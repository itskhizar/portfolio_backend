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
    let source_project_id = createDto.source_project_id;

    if (source_project_id && source_project_id.trim() !== '') {
      const existingProject = await this.projectRepository.findOne({
        where: { id: source_project_id },
      });
      if (!existingProject) {
        source_project_id = undefined;
      }
    } else {
      source_project_id = undefined;
    }

    const review = this.reviewRepository.create({
      ...createDto,
      source_project_id,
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
