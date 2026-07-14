import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JourneyMilestone } from './entities/journey-milestone.entity';
import { CreateJourneyMilestoneDto } from './dto/create-milestone.dto';
import { UpdateJourneyMilestoneDto } from './dto/update-milestone.dto';

@Injectable()
export class JourneyService {
  constructor(
    @InjectRepository(JourneyMilestone)
    private readonly milestoneRepository: Repository<JourneyMilestone>,
  ) {}

  async create(createDto: CreateJourneyMilestoneDto): Promise<JourneyMilestone> {
    const milestone = this.milestoneRepository.create({
      ...createDto,
      milestone_date: new Date(createDto.milestone_date),
    });
    return this.milestoneRepository.save(milestone);
  }

  async findAll(): Promise<JourneyMilestone[]> {
    return this.milestoneRepository.find({
      order: {
        display_order: 'ASC',
        milestone_date: 'ASC',
      },
    });
  }

  async findOne(id: string): Promise<JourneyMilestone> {
    const milestone = await this.milestoneRepository.findOne({ where: { id } });
    if (!milestone) {
      throw new NotFoundException(`Journey milestone with ID "${id}" not found`);
    }
    return milestone;
  }

  async update(id: string, updateDto: UpdateJourneyMilestoneDto): Promise<JourneyMilestone> {
    const milestone = await this.findOne(id);
    
    const updateData: any = { ...updateDto };
    if (updateDto.milestone_date) {
      updateData.milestone_date = new Date(updateDto.milestone_date);
    }

    Object.assign(milestone, updateData);
    return this.milestoneRepository.save(milestone);
  }

  async remove(id: string): Promise<void> {
    const milestone = await this.findOne(id);
    await this.milestoneRepository.remove(milestone);
  }
}
