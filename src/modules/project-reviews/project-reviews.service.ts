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
    const payload: Partial<ProjectReview> = {
      reviewer_name: createDto.reviewer_name,
      reviewer_email: createDto.reviewer_email,
      rating: Number(createDto.rating) || 5,
      comment: createDto.comment,
      status: ReviewStatus.PENDING,
      edited_by_admin: false,
    };

    if (createDto.source_project_id && typeof createDto.source_project_id === 'string' && createDto.source_project_id.trim() !== '') {
      try {
        const existingProject = await this.projectRepository.findOne({
          where: { id: createDto.source_project_id.trim() },
        });
        if (existingProject) {
          payload.source_project_id = existingProject.id;
        }
      } catch (err) {
        // If invalid UUID or database check fails, leave source_project_id omitted
      }
    }

    const review = this.reviewRepository.create(payload);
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
