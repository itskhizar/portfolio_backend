import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectReview } from './entities/project-review.entity';
import { PortfolioProject } from '../portfolio-projects/entities/portfolio-project.entity';
import { CreateProjectReviewDto, ModerateProjectReviewDto } from './project-reviews.dto';
import { ReviewStatus } from '../../common/enums';

@Injectable()
export class ProjectReviewsService {
  constructor(
    @InjectRepository(ProjectReview)
    private readonly reviewRepository: Repository<ProjectReview>,
    @InjectRepository(PortfolioProject)
    private readonly projectRepository: Repository<PortfolioProject>,
  ) {}

  async create(createDto: CreateProjectReviewDto): Promise<ProjectReview> {
    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let validProjectId: string | null = null;

    if (createDto.source_project_id && typeof createDto.source_project_id === 'string') {
      const trimmed = createDto.source_project_id.trim();
      if (UUID_REGEX.test(trimmed)) {
        try {
          const existingProject = await this.projectRepository.findOne({
            where: { id: trimmed },
          });
          if (existingProject) {
            validProjectId = existingProject.id;
          }
        } catch {
          validProjectId = null;
        }
      }
    }

    const review = this.reviewRepository.create({
      reviewer_name: createDto.reviewer_name,
      reviewer_email: createDto.reviewer_email,
      rating: Number(createDto.rating) || 5,
      comment: createDto.comment,
      source_project_id: validProjectId as any,
      status: ReviewStatus.PENDING,
      edited_by_admin: false,
    });
    return this.reviewRepository.save(review);
  }

  async findAll(): Promise<ProjectReview[]> {
    return this.reviewRepository.find({ order: { created_at: 'DESC' } });
  }

  async findApproved(): Promise<ProjectReview[]> {
    return this.reviewRepository.find({
      where: { status: ReviewStatus.APPROVED },
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: string): Promise<ProjectReview> {
    const review = await this.reviewRepository.findOne({ where: { id } });
    if (!review) {
      throw new NotFoundException(`Review with ID ${id} not found`);
    }
    return review;
  }

  async moderate(id: string, dto: ModerateProjectReviewDto): Promise<ProjectReview> {
    const review = await this.findOne(id);
    review.status = dto.status;
    if (dto.comment !== undefined && dto.comment !== null) {
      review.comment = dto.comment;
      review.edited_by_admin = true;
    } else if (dto.edited_by_admin !== undefined) {
      review.edited_by_admin = dto.edited_by_admin;
    }
    if (dto.status === 'approved' || dto.status === 'rejected') {
      review.approved_at = new Date();
    }
    return this.reviewRepository.save(review);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const review = await this.findOne(id);
    await this.reviewRepository.remove(review);
    return { deleted: true };
  }

}
