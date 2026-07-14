import { PartialType } from '@nestjs/swagger';
import { CreateJourneyMilestoneDto } from './create-milestone.dto';

export class UpdateJourneyMilestoneDto extends PartialType(CreateJourneyMilestoneDto) {}
