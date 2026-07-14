import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PortfolioProject } from './entities/portfolio-project.entity';
import { ProjectLike } from './entities/project-like.entity';
import { CreatePortfolioProjectDto } from './dto/create-project.dto';
import { UpdatePortfolioProjectDto } from './dto/update-project.dto';
import { ProjectCategory } from '../../common/enums';

@Injectable()
export class PortfolioProjectsService {
  constructor(
    @InjectRepository(PortfolioProject)
    private readonly projectRepository: Repository<PortfolioProject>,
    @InjectRepository(ProjectLike)
    private readonly likeRepository: Repository<ProjectLike>,
  ) {}

  async create(createDto: CreatePortfolioProjectDto): Promise<PortfolioProject> {
    const project = this.projectRepository.create(this.mapDto(createDto) as Partial<PortfolioProject>);
    return this.projectRepository.save(project);
  }

  async findAll(options?: {
    category?: ProjectCategory;
    featuredOnly?: boolean;
    publishedOnly?: boolean;
  }): Promise<PortfolioProject[]> {
    const query = this.projectRepository.createQueryBuilder('project');

    if (options?.category) {
      query.andWhere('project.category = :category', { category: options.category });
    }

    if (options?.featuredOnly) {
      query.andWhere('project.is_featured = :isFeatured', { isFeatured: true });
    }

    if (options?.publishedOnly !== false) {
      query.andWhere('project.is_published = :isPublished', { isPublished: true });
    }

    query.orderBy('project.display_order', 'ASC')
      .addOrderBy('project.created_at', 'DESC');

    return query.getMany();
  }

  async findOne(id: string): Promise<PortfolioProject> {
    const project = await this.projectRepository.findOne({
      where: { id },
    });
    if (!project) {
      throw new NotFoundException(`Portfolio project with ID "${id}" not found`);
    }
    return project;
  }

  async update(id: string, updateDto: UpdatePortfolioProjectDto): Promise<PortfolioProject> {
    const project = await this.findOne(id);
    Object.assign(project, this.mapDto(updateDto));
    return this.projectRepository.save(project);
  }

  private mapDto(dto: CreatePortfolioProjectDto | UpdatePortfolioProjectDto) {
    const mapped: any = { ...dto };
    if ((dto as any).repository_url) mapped.github_url = (dto as any).repository_url;
    if ((dto as any).live_demo_url) mapped.live_url = (dto as any).live_demo_url;
    if ((dto as any).image_url) mapped.thumbnail_url = (dto as any).image_url;
    if ((dto as any).demo_url) mapped.live_url = (dto as any).demo_url;
    delete mapped.repository_url;
    delete mapped.live_demo_url;
    delete mapped.image_url;
    delete mapped.demo_url;
    return mapped;
  }

  async remove(id: string): Promise<void> {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
  }

  async like(projectId: string, fingerprint: string, ipAddress?: string): Promise<PortfolioProject> {
    const project = await this.findOne(projectId);

    // Check for existing like by this fingerprint on this project
    const existingLike = await this.likeRepository.findOne({
      where: {
        project_id: projectId,
        visitor_fingerprint: fingerprint,
      },
    });

    if (existingLike) {
      throw new ConflictException('You have already liked this project');
    }

    // Create a new like record
    const like = this.likeRepository.create({
      project_id: projectId,
      visitor_fingerprint: fingerprint,
      ip_address: ipAddress,
    });
    await this.likeRepository.save(like);

    // Increment likes count on the project
    project.likes_count += 1;
    return this.projectRepository.save(project);
  }
}
