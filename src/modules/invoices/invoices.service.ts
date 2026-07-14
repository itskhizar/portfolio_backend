import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomBytes } from 'crypto';
import { Invoice, InvoiceItem } from './entities/invoices.entities';
import { InvoiceStatus } from '../../common/enums';
import { CreateInvoiceDto, UpdateInvoiceDto, CreateInvoiceItemDto, UpdateInvoiceItemDto } from './invoices.dto';
import { serializeInvoice } from '../../common/utils/api-serializers';
import { ClientProject } from '../client-projects/entities/client-projects.entities';
import { User } from '../users/entities/user.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
    @InjectRepository(InvoiceItem)
    private readonly itemRepository: Repository<InvoiceItem>,
    @InjectRepository(ClientProject)
    private readonly projectRepository: Repository<ClientProject>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private token() {
    return randomBytes(24).toString('hex');
  }

  private async hydrate(invoice: Invoice) {
    const project = invoice.project_id
      ? await this.projectRepository.findOne({ where: { id: invoice.project_id }, relations: { client: true } })
      : null;
    const client = invoice.client_id
      ? await this.userRepository.findOne({ where: { id: invoice.client_id } })
      : project?.client;
    return serializeInvoice({ ...invoice, project, client }, project, client);
  }

  async create(createDto: CreateInvoiceDto) {
    const projectId = createDto.client_project_id || createDto.project_id;
    let clientId = createDto.client_id;
    if (projectId && !clientId) {
      const project = await this.projectRepository.findOne({ where: { id: projectId } });
      clientId = project?.client_id;
    }

    const invoice = this.invoiceRepository.create({
      project_id: projectId,
      client_id: clientId,
      invoice_number: createDto.invoice_number,
      status: createDto.status ?? InvoiceStatus.DRAFT,
      due_date: createDto.due_date,
      tax_rate: String(createDto.tax_rate ?? 0),
      discount_amount: String(createDto.discount_amount ?? 0),
      notes: createDto.notes,
      shareable_link_token: this.token(),
    });
    const saved = await this.invoiceRepository.save(invoice);

    if (createDto.line_items?.length) {
      for (const [index, item] of createDto.line_items.entries()) {
        await this.addItem(saved.id, {
          description: item.description,
          quantity: item.quantity,
          unit_price: String(item.unit_price),
          display_order: index,
        });
      }
    }

    return this.hydrate(await this.findOneEntity(saved.id));
  }

  async findAll(projectId?: string) {
    const where = projectId ? { project_id: projectId } : {};
    const invoices = await this.invoiceRepository.find({
      where,
      relations: { items: true },
      order: { created_at: 'DESC' },
    });
    return Promise.all(invoices.map((inv) => this.hydrate(inv)));
  }

  async findAllForClient(clientId: string) {
    const invoices = await this.invoiceRepository.find({
      where: { client_id: clientId },
      relations: { items: true },
      order: { created_at: 'DESC' },
    });
    return Promise.all(invoices.map((inv) => this.hydrate(inv)));
  }

  private async findOneEntity(id: string) {
    const invoice = await this.invoiceRepository.findOne({ where: { id }, relations: { items: true } });
    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }
    return invoice;
  }

  async findOne(id: string) {
    return this.hydrate(await this.findOneEntity(id));
  }

  async findByToken(token: string) {
    const invoice = await this.invoiceRepository.findOne({
      where: { shareable_link_token: token },
      relations: { items: true },
    });
    if (!invoice) {
      throw new NotFoundException(`Invoice with token ${token} not found`);
    }
    return this.hydrate(invoice);
  }

  async update(id: string, dto: UpdateInvoiceDto) {
    const invoice = await this.findOneEntity(id);
    if (dto.client_project_id || dto.project_id) {
      invoice.project_id = dto.client_project_id || dto.project_id;
    }
    if (dto.invoice_number !== undefined) invoice.invoice_number = dto.invoice_number;
    if (dto.status !== undefined) invoice.status = dto.status;
    if (dto.due_date !== undefined) invoice.due_date = dto.due_date;
    if (dto.tax_rate !== undefined) invoice.tax_rate = String(dto.tax_rate);
    if (dto.discount_amount !== undefined) invoice.discount_amount = String(dto.discount_amount);
    if (dto.notes !== undefined) invoice.notes = dto.notes;
    await this.invoiceRepository.save(invoice);

    if (dto.line_items) {
      await this.itemRepository.delete({ invoice_id: id });
      for (const [index, item] of dto.line_items.entries()) {
        await this.addItem(id, {
          description: item.description,
          quantity: item.quantity,
          unit_price: String(item.unit_price),
          display_order: index,
        });
      }
    }

    return this.hydrate(await this.findOneEntity(id));
  }

  async remove(id: string): Promise<void> {
    const invoice = await this.findOneEntity(id);
    await this.invoiceRepository.remove(invoice);
  }

  async addItem(invoiceId: string, dto: CreateInvoiceItemDto) {
    await this.findOneEntity(invoiceId);
    const item = this.itemRepository.create({
      ...dto,
      invoice_id: invoiceId,
      unit_price: String(dto.unit_price),
      total_price: (Number(dto.unit_price) * dto.quantity).toFixed(2),
      display_order: dto.display_order ?? 0,
    });
    const saved = await this.itemRepository.save(item);
    await this.recalculateTotals(invoiceId);
    return saved;
  }

  async updateItem(id: string, dto: UpdateInvoiceItemDto) {
    const item = await this.itemRepository.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Invoice item with ID ${id} not found`);
    }
    Object.assign(item, dto);
    if (dto.unit_price !== undefined) item.unit_price = String(dto.unit_price);
    item.total_price = (Number(item.unit_price) * item.quantity).toFixed(2);
    const saved = await this.itemRepository.save(item);
    await this.recalculateTotals(item.invoice_id);
    return saved;
  }

  async removeItem(id: string): Promise<void> {
    const item = await this.itemRepository.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Invoice item with ID ${id} not found`);
    }
    const invoiceId = item.invoice_id;
    await this.itemRepository.remove(item);
    await this.recalculateTotals(invoiceId);
  }

  async listItems(invoiceId: string) {
    return this.itemRepository.find({ where: { invoice_id: invoiceId }, order: { display_order: 'ASC' } });
  }

  private async recalculateTotals(invoiceId: string): Promise<void> {
    const items = await this.itemRepository.find({ where: { invoice_id: invoiceId } });
    const invoice = await this.invoiceRepository.findOne({ where: { id: invoiceId } });
    if (!invoice) return;

    const subtotal = items.reduce((sum, item) => sum + Number(item.total_price), 0);
    const discountAmt = Number(invoice.discount_amount ?? 0);
    const taxRate = Number(invoice.tax_rate ?? 0);
    const taxable = Math.max(subtotal - discountAmt, 0);
    const taxAmount = parseFloat((taxable * taxRate / 100).toFixed(2));
    const totalAmount = parseFloat((taxable + taxAmount).toFixed(2));

    await this.invoiceRepository.update(invoiceId, {
      subtotal: subtotal.toFixed(2),
      tax_amount: taxAmount.toFixed(2),
      total_amount: totalAmount.toFixed(2),
    });
  }
}
