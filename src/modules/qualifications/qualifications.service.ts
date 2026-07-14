import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Qualification } from './entities/qualification.entity';
import { CreateQualificationDto } from './dto/create-qualification.dto';
import { UpdateQualificationDto } from './dto/update-qualification.dto';

@Injectable()
export class QualificationsService {
  constructor(
    @InjectRepository(Qualification)
    private readonly repo: Repository<Qualification>,
  ) {}

  async create(dto: CreateQualificationDto): Promise<Qualification> {
    const q = this.repo.create(dto);
    return this.repo.save(q);
  }

  async findAll(): Promise<Qualification[]> {
    return this.repo.find({
      order: { display_order: 'ASC', created_at: 'ASC' },
    });
  }

  async findActive(): Promise<Qualification[]> {
    return this.repo.find({
      where: { is_active: true },
      order: { display_order: 'ASC', created_at: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Qualification> {
    const q = await this.repo.findOne({ where: { id } });
    if (!q) throw new NotFoundException(`Qualification ${id} not found`);
    return q;
  }

  async update(id: string, dto: UpdateQualificationDto): Promise<Qualification> {
    const q = await this.findOne(id);
    Object.assign(q, dto);
    return this.repo.save(q);
  }

  async remove(id: string): Promise<void> {
    const q = await this.findOne(id);
    await this.repo.remove(q);
  }
}
