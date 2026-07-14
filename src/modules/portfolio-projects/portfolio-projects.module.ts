import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PortfolioProject } from './entities/portfolio-project.entity';
import { ProjectLike } from './entities/project-like.entity';
import { PortfolioProjectsService } from './portfolio-projects.service';
import { PortfolioProjectsController } from './portfolio-projects.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PortfolioProject, ProjectLike])],
  controllers: [PortfolioProjectsController],
  providers: [PortfolioProjectsService],
  exports: [PortfolioProjectsService],
})
export class PortfolioProjectsModule {}
