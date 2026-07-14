import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectRequestsService } from './project-requests.service';
import { ProjectRequestsController } from './project-requests.controller';
import { ProjectRequest } from './entities/project-request.entity';
import { ProjectStateHistory } from './entities/project-state-history.entity';
import { ClientProject } from '../client-projects/entities/client-projects.entities';
import { User } from '../users/entities/user.entity';
import { ServiceCategory } from '../service-categories/entities/service-category.entity';
import { EmailModule } from '../email/email.module';
import { EmailTemplatesModule } from '../email-templates/email-templates.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectRequest,
      ProjectStateHistory,
      ClientProject,
      User,
      ServiceCategory,
    ]),
    EmailModule,
    EmailTemplatesModule,
  ],
  controllers: [ProjectRequestsController],
  providers: [ProjectRequestsService],
  exports: [ProjectRequestsService],
})
export class ProjectRequestsModule {}
