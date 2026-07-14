import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Qualification } from './entities/qualification.entity';
import { QualificationsService } from './qualifications.service';
import { QualificationsController } from './qualifications.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Qualification])],
  providers: [QualificationsService],
  controllers: [QualificationsController],
  exports: [QualificationsService],
})
export class QualificationsModule {}
