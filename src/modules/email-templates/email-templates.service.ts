import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailTemplate } from './entities/email-template.entity';
import { CreateEmailTemplateDto } from './dto/create-template.dto';
import { UpdateEmailTemplateDto } from './dto/update-template.dto';
import { TemplateKey } from '../../common/enums';
import { EmailService } from '../email/email.service';

@Injectable()
export class EmailTemplatesService {
  constructor(
    @InjectRepository(EmailTemplate)
    private readonly templateRepository: Repository<EmailTemplate>,
    private readonly emailService: EmailService,
  ) {}

  async create(createDto: CreateEmailTemplateDto): Promise<EmailTemplate> {
    const existing = await this.templateRepository.findOne({
      where: { template_key: createDto.template_key },
    });
    if (existing) {
      throw new ConflictException(`Template with key ${createDto.template_key} already exists`);
    }
    const template = this.templateRepository.create(createDto);
    return this.templateRepository.save(template);
  }

  async findAll(): Promise<EmailTemplate[]> {
    return this.templateRepository.find();
  }

  async findOne(id: string): Promise<EmailTemplate> {
    const template = await this.templateRepository.findOne({ where: { id } });
    if (!template) {
      throw new NotFoundException(`Template with ID ${id} not found`);
    }
    return template;
  }

  async findByKey(key: TemplateKey): Promise<EmailTemplate> {
    const template = await this.templateRepository.findOne({ where: { template_key: key, is_active: true } });
    if (!template) {
      throw new NotFoundException(`Active email template with key ${key} not found`);
    }
    return template;
  }

  async update(id: string, updateDto: UpdateEmailTemplateDto, adminId?: string): Promise<EmailTemplate> {
    const template = await this.findOne(id);
    Object.assign(template, updateDto);
    if (adminId) {
      template.last_edited_by = adminId;
    }
    return this.templateRepository.save(template);
  }

  async remove(id: string): Promise<void> {
    const template = await this.findOne(id);
    await this.templateRepository.remove(template);
  }

  async render(key: TemplateKey, variables: Record<string, string>): Promise<{ subject: string; html: string }> {
    const template = await this.findByKey(key);

    let html = template.body_html;
    let subject = template.subject;

    for (const [varName, varVal] of Object.entries(variables)) {
      const regex = new RegExp(`{{\\s*${varName}\\s*}}`, 'g');
      html = html.replace(regex, varVal || '');
      subject = subject.replace(regex, varVal || '');
    }

    return { subject, html };
  }

  async sendTest(id: string, email: string) {
    const template = await this.findOne(id);
    await this.emailService.sendEmail(
      email,
      `[TEST] ${template.subject}`,
      template.body_html,
    );
    return { message: `Test email sent to ${email}` };
  }
}
