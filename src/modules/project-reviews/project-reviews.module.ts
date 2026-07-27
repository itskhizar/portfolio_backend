import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectReviewsService } from './project-reviews.service';
import { ProjectReviewsController } from './project-reviews.controller';
import { ProjectReview } from './entities/project-review.entity';
import { PortfolioProject } from '../portfolio-projects/entities/portfolio-project.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectReview, PortfolioProject])],
  controllers: [ProjectReviewsController],
  providers: [ProjectReviewsService],
  exports: [ProjectReviewsService],
})
export class ProjectReviewsModule {}
