import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
import { ProjectRequest } from './entities/project-request.entity';
import { ProjectStateHistory } from './entities/project-state-history.entity';
import { CreateProjectRequestDto } from './dto/create-project-request.dto';
import { UpdateProjectRequestDto } from './dto/update-project-request.dto';
import { ChangeRequestStatusDto } from './dto/change-request-status.dto';
import { ClientProject } from '../client-projects/entities/client-projects.entities';
import { User } from '../users/entities/user.entity';
import { ServiceCategory } from '../service-categories/entities/service-category.entity';
import { EmailService } from '../email/email.service';
import { EmailTemplatesService } from '../email-templates/email-templates.service';
import { ProjectStatus, UserRole, TemplateKey } from '../../common/enums';
import { parseStatus, toProjectStatus } from '../../common/utils/status.util';
import { serializeProjectRequest } from '../../common/utils/api-serializers';

@Injectable()
export class ProjectRequestsService {
  constructor(
    @InjectRepository(ProjectRequest)
    private readonly requestRepository: Repository<ProjectRequest>,
    @InjectRepository(ProjectStateHistory)
    private readonly historyRepository: Repository<ProjectStateHistory>,
    @InjectRepository(ClientProject)
    private readonly clientProjectRepository: Repository<ClientProject>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(ServiceCategory)
    private readonly categoryRepository: Repository<ServiceCategory>,
    private readonly emailService: EmailService,
    private readonly emailTemplatesService: EmailTemplatesService,
  ) {}

  async create(createDto: CreateProjectRequestDto) {
    const existing = await this.requestRepository.findOne({
      where: { client_email: ILike(createDto.client_email), project_title: createDto.project_title },
    });
    if (existing) {
      throw new ConflictException('A request for this client and project title already exists');
    }
    const request = this.requestRepository.create(createDto);
    const saved = await this.requestRepository.save(request);
    return this.loadAndSerialize(saved.id);
  }

  async findAll(options?: { status?: string; clientEmail?: string }) {
    const query = this.requestRepository
      .createQueryBuilder('request')
      .leftJoinAndSelect('request.service_category', 'service_category');

    if (options?.status) {
      query.andWhere('request.status = :status', { status: toProjectStatus(options.status) });
    }
    if (options?.clientEmail) {
      query.andWhere('request.client_email ILIKE :email', { email: `%${options.clientEmail}%` });
    }

    query.orderBy('request.created_at', 'DESC');
    const rows = await query.getMany();
    return rows.map((row) => serializeProjectRequest(row));
  }

  async findOne(id: string) {
    const request = await this.requestRepository.findOne({
      where: { id },
      relations: { state_history: true, service_category: true },
    });
    if (!request) {
      throw new NotFoundException(`Project request with ID ${id} not found`);
    }
    return serializeProjectRequest(request);
  }

  async update(id: string, updateDto: UpdateProjectRequestDto & { status?: string }, adminUserId?: string) {
    const request = await this.requestRepository.findOne({ where: { id } });
    if (!request) {
      throw new NotFoundException(`Project request with ID ${id} not found`);
    }

    if (updateDto.status !== undefined) {
      const nextStatus = toProjectStatus(updateDto.status);
      return this.changeStatus(id, {
        status: nextStatus,
        admin_notes: updateDto.admin_notes,
        changed_by: adminUserId,
      });
    }

    const { status: _status, ...rest } = updateDto as any;
    Object.assign(request, rest);
    await this.requestRepository.save(request);
    return this.loadAndSerialize(id);
  }

  async changeStatus(id: string, statusDto: ChangeRequestStatusDto) {
    const request = await this.requestRepository.findOne({ where: { id } });
    if (!request) {
      throw new NotFoundException(`Project request with ID ${id} not found`);
    }

    const nextStatus = toProjectStatus(statusDto.status as unknown as string);
    if (request.status === nextStatus) {
      return this.loadAndSerialize(id);
    }

    const history = this.historyRepository.create({
      request_id: id,
      from_state: request.status,
      to_state: nextStatus,
      changed_by: statusDto.changed_by,
      note: statusDto.admin_notes,
    });

    request.status = nextStatus;
    if (statusDto.admin_notes !== undefined) {
      request.admin_notes = statusDto.admin_notes;
    }

    await this.historyRepository.save(history);
    await this.requestRepository.save(request);

    // Sync status to client project if it exists
    const clientProject = await this.clientProjectRepository.findOne({ where: { request_id: id } });
    if (clientProject && clientProject.status !== nextStatus) {
      clientProject.status = nextStatus;
      await this.clientProjectRepository.save(clientProject);
    }

    if (nextStatus === ProjectStatus.ACCEPTED) {
      await this.handleAcceptedRequest(request);
    } else if (nextStatus === ProjectStatus.REJECTED) {
      await this.sendTemplateEmail(request.client_email, TemplateKey.REJECTION, {
        client_name: request.client_name,
        project_title: request.project_title,
      });
    } else if (nextStatus === ProjectStatus.ON_HOLD) {
      await this.sendTemplateEmail(request.client_email, TemplateKey.ON_HOLD, {
        client_name: request.client_name,
        project_title: request.project_title,
      });
    }

    return this.loadAndSerialize(id);
  }

  private async handleAcceptedRequest(request: ProjectRequest) {
    let user = await this.userRepository.findOne({
      where: { email: ILike(request.client_email) },
    });

    let tempPassword: string | null = null;

    if (!user) {
      tempPassword = randomBytes(4).toString('hex') + 'A1!';
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(tempPassword, salt);
      user = this.userRepository.create({
        name: request.client_name,
        email: request.client_email.toLowerCase(),
        password_hash: hashedPassword,
        plain_password: tempPassword,
        role: UserRole.CLIENT,
        is_active: true,
        created_by_request_id: request.id,
        credentials_sent: false,
        first_login_complete: false,
      });
      user = await this.userRepository.save(user);
    } else if (user.is_deleted) {
      tempPassword = randomBytes(4).toString('hex') + 'A1!';
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(tempPassword, salt);
      user.is_deleted = false;
      user.is_active = true;
      user.name = request.client_name;
      user.password_hash = hashedPassword;
      user.plain_password = tempPassword;
      user.credentials_sent = false;
      user.first_login_complete = false;
      user = await this.userRepository.save(user);
    }

    request.created_user_id = user.id;
    await this.requestRepository.save(request);

    const existingProject = await this.clientProjectRepository.findOne({
      where: { request_id: request.id },
    });

    if (!existingProject) {
      const project = this.clientProjectRepository.create({
        request_id: request.id,
        client_id: user.id,
        title: request.project_title,
        description: request.project_description,
        status: ProjectStatus.ACCEPTED,
        completion_percentage: 0,
        is_published_to_portfolio: false,
      });
      await this.clientProjectRepository.save(project);
    }

    const templateKey = tempPassword ? TemplateKey.CREDENTIALS : TemplateKey.WELCOME;
    await this.sendTemplateEmail(request.client_email, templateKey, {
      client_name: request.client_name,
      project_title: request.project_title,
      email: request.client_email,
      password: tempPassword || '',
      portal_url: process.env.CLIENT_PORTAL_URL || 'http://localhost:5173/client/login',
    });

    if (tempPassword) {
      user.credentials_sent = true;
      await this.userRepository.save(user);
    }
  }

  private async sendTemplateEmail(to: string, key: TemplateKey, vars: Record<string, string>) {
    try {
      const template = await this.emailTemplatesService.findByKey(key);
      let html = template.body_html;
      let subject = template.subject;
      Object.entries(vars).forEach(([k, v]) => {
        const token = new RegExp(`{{\\s*${k}\\s*}}`, 'g');
        html = html.replace(token, v || '');
        subject = subject.replace(token, v || '');
      });
      await this.emailService.sendEmail(to, subject, html);
    } catch (err) {
      // Email delivery should not block status changes
    }
  }

  private async loadAndSerialize(id: string) {
    const request = await this.requestRepository.findOne({
      where: { id },
      relations: { service_category: true, state_history: true },
    });
    if (!request) {
      throw new NotFoundException(`Project request with ID ${id} not found`);
    }
    return serializeProjectRequest(request);
  }
}
