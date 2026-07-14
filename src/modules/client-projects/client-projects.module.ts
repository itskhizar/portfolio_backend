import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientProjectsService } from './client-projects.service';
import { ClientProjectsController } from './client-projects.controller';
import { ClientProject, ProjectMilestone, ProjectStatusUpdate, ProjectFile } from './entities/client-projects.entities';
import { ProjectRequest } from '../project-requests/entities/project-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClientProject, ProjectMilestone, ProjectStatusUpdate, ProjectFile, ProjectRequest])],
  controllers: [ClientProjectsController],
  providers: [ClientProjectsService],
  exports: [ClientProjectsService],
})
export class ClientProjectsModule {}
