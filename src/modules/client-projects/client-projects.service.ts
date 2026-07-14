import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProject, ProjectMilestone, ProjectStatusUpdate, ProjectFile } from './entities/client-projects.entities';
import { ProjectStatus } from '../../common/enums';
import {
  CreateClientProjectDto,
  UpdateClientProjectDto,
  CreateProjectMilestoneDto,
  UpdateProjectMilestoneDto,
  CreateProjectStatusUpdateDto,
  CreateProjectFileDto,
  UpdateProjectFileDto,
} from './client-projects.dto';
import {
  serializeClientProject,
  serializeProjectMilestone,
  serializeStatusUpdate,
} from '../../common/utils/api-serializers';
import { toProjectStatus } from '../../common/utils/status.util';
import { ProjectRequest } from '../project-requests/entities/project-request.entity';

@Injectable()
export class ClientProjectsService {
  constructor(
    @InjectRepository(ClientProject)
    private readonly projectRepository: Repository<ClientProject>,
    @InjectRepository(ProjectMilestone)
    private readonly milestoneRepository: Repository<ProjectMilestone>,
    @InjectRepository(ProjectStatusUpdate)
    private readonly statusUpdateRepository: Repository<ProjectStatusUpdate>,
    @InjectRepository(ProjectFile)
    private readonly fileRepository: Repository<ProjectFile>,
    @InjectRepository(ProjectRequest)
    private readonly requestRepository: Repository<ProjectRequest>,
  ) {}

  private mapCreateDto(dto: CreateClientProjectDto) {
    return {
      request_id: dto.request_id,
      client_id: dto.client_id,
      title: dto.project_title || dto.title,
      description: dto.description,
      status: dto.status ?? ProjectStatus.ACCEPTED,
      completion_percentage: dto.completion_percentage ?? 0,
      is_published_to_portfolio: dto.is_published_to_portfolio ?? false,
      start_date: dto.start_date,
      estimated_end_date: dto.end_date || dto.estimated_end_date,
      total_amount: dto.agreed_amount !== undefined ? String(dto.agreed_amount) : undefined,
      admin_notes: dto.admin_notes,
    };
  }

  private mapUpdateDto(dto: UpdateClientProjectDto) {
    const mapped: Partial<ClientProject> = {};
    if (dto.project_title || dto.title) mapped.title = dto.project_title || dto.title;
    if (dto.description !== undefined) mapped.description = dto.description;
    if (dto.status !== undefined) mapped.status = dto.status;
    if (dto.completion_percentage !== undefined) mapped.completion_percentage = dto.completion_percentage;
    if (dto.is_published_to_portfolio !== undefined) mapped.is_published_to_portfolio = dto.is_published_to_portfolio;
    if (dto.start_date !== undefined) mapped.start_date = dto.start_date as any;
    if (dto.end_date !== undefined || dto.estimated_end_date !== undefined) {
      mapped.estimated_end_date = (dto.end_date || dto.estimated_end_date) as any;
    }
    if (dto.agreed_amount !== undefined) mapped.total_amount = String(dto.agreed_amount);
    if (dto.admin_notes !== undefined) mapped.admin_notes = dto.admin_notes;
    return mapped;
  }

  private async loadProject(id: string) {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: {
        milestones: true,
        status_updates: true,
        files: true,
        client: true,
        request: { service_category: true },
      },
    });
    if (!project) {
      throw new NotFoundException(`Client project with ID ${id} not found`);
    }
    return project;
  }

  private serialize(project: ClientProject) {
    return serializeClientProject(project, project.client, project.request);
  }

  async create(createDto: CreateClientProjectDto) {
    const project = this.projectRepository.create(this.mapCreateDto(createDto));
    const saved = await this.projectRepository.save(project);
    return this.serialize(await this.loadProject(saved.id));
  }

  async findAll() {
    const projects = await this.projectRepository.find({
      relations: { client: true, request: { service_category: true }, milestones: true, status_updates: true, files: true },
      order: { created_at: 'DESC' },
    });
    return projects.map((p) => this.serialize(p));
  }

  async findAllForClient(clientId: string) {
    const projects = await this.projectRepository.find({
      where: { client_id: clientId },
      relations: { client: true, request: { service_category: true }, milestones: true, status_updates: true, files: true },
      order: { created_at: 'DESC' },
    });
    return projects.map((p) => this.serialize(p));
  }

  async findOne(id: string) {
    return this.serialize(await this.loadProject(id));
  }

  async update(id: string, updateDto: UpdateClientProjectDto) {
    const project = await this.loadProject(id);
    const updatedFields = this.mapUpdateDto(updateDto);
    Object.assign(project, updatedFields);
    await this.projectRepository.save(project);

    if (updatedFields.status !== undefined && project.request_id) {
      const request = await this.requestRepository.findOne({ where: { id: project.request_id } });
      if (request && request.status !== updatedFields.status) {
        request.status = updatedFields.status;
        await this.requestRepository.save(request);
      }
    }

    return this.serialize(await this.loadProject(id));
  }

  async remove(id: string): Promise<void> {
    const project = await this.loadProject(id);
    await this.projectRepository.remove(project);
  }

  async listMilestones(projectId: string) {
    await this.loadProject(projectId);
    const milestones = await this.milestoneRepository.find({
      where: { project_id: projectId },
      order: { display_order: 'ASC', due_date: 'ASC' },
    });
    return milestones.map(serializeProjectMilestone);
  }

  async addMilestone(projectId: string, dto: CreateProjectMilestoneDto) {
    await this.loadProject(projectId);
    const milestone = this.milestoneRepository.create({
      ...dto,
      project_id: projectId,
      is_completed: false,
      display_order: dto.display_order ?? 0,
    });
    const saved = await this.milestoneRepository.save(milestone);
    return serializeProjectMilestone(saved);
  }

  async updateMilestone(id: string, dto: UpdateProjectMilestoneDto) {
    const milestone = await this.milestoneRepository.findOne({ where: { id } });
    if (!milestone) {
      throw new NotFoundException(`Project milestone with ID ${id} not found`);
    }
    if (dto.is_completed !== undefined) {
      milestone.is_completed = dto.is_completed;
      milestone.completed_date = dto.is_completed
        ? (dto.completion_date ? new Date(dto.completion_date) : new Date())
        : undefined;
    }
    if (dto.title !== undefined) milestone.title = dto.title;
    if (dto.description !== undefined) milestone.description = dto.description;
    if (dto.due_date !== undefined) milestone.due_date = dto.due_date;
    if (dto.display_order !== undefined) milestone.display_order = dto.display_order;
    const saved = await this.milestoneRepository.save(milestone);
    return serializeProjectMilestone(saved);
  }

  async removeMilestone(id: string): Promise<void> {
    const milestone = await this.milestoneRepository.findOne({ where: { id } });
    if (!milestone) {
      throw new NotFoundException(`Project milestone with ID ${id} not found`);
    }
    await this.milestoneRepository.remove(milestone);
  }

  async addStatusUpdate(projectId: string, dto: CreateProjectStatusUpdateDto, createdBy: string) {
    const project = await this.loadProject(projectId);
    const update = this.statusUpdateRepository.create({
      title: dto.title,
      details: dto.details || dto.message || '',
      project_id: projectId,
      created_by: createdBy,
      status_at_time: dto.progress_at_time ? toProjectStatus(dto.progress_at_time) : project.status,
      sent_via_email: false,
    });
    const saved = await this.statusUpdateRepository.save(update);
    return serializeStatusUpdate(saved);
  }

  async listStatusUpdates(projectId: string) {
    await this.loadProject(projectId);
    const updates = await this.statusUpdateRepository.find({
      where: { project_id: projectId },
      order: { created_at: 'DESC' },
    });
    return updates.map(serializeStatusUpdate);
  }

  async addFile(projectId: string, dto: CreateProjectFileDto) {
    await this.loadProject(projectId);
    const file = this.fileRepository.create({
      ...dto,
      project_id: projectId,
      is_deliverable: dto.is_deliverable ?? false,
    });
    return this.fileRepository.save(file);
  }

  async listFiles(projectId: string) {
    await this.loadProject(projectId);
    return this.fileRepository.find({ where: { project_id: projectId }, order: { created_at: 'DESC' } });
  }

  async updateFile(id: string, dto: UpdateProjectFileDto) {
    const file = await this.fileRepository.findOne({ where: { id } });
    if (!file) {
      throw new NotFoundException(`Project file with ID ${id} not found`);
    }
    Object.assign(file, dto);
    return this.fileRepository.save(file);
  }

  async removeFile(id: string): Promise<void> {
    const file = await this.fileRepository.findOne({ where: { id } });
    if (!file) {
      throw new NotFoundException(`Project file with ID ${id} not found`);
    }
    await this.fileRepository.remove(file);
  }
}
