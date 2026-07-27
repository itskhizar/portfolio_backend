import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { ServiceCategory } from '../service-categories/entities/service-category.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
    @InjectRepository(ServiceCategory)
    private readonly categoryRepository: Repository<ServiceCategory>,
  ) {}

  async create(createServiceDto: CreateServiceDto): Promise<Service> {
    if (createServiceDto.category_id) {
      const category = await this.categoryRepository.findOne({
        where: { id: createServiceDto.category_id },
      });
      if (!category) {
        throw new NotFoundException(`Service category with ID "${createServiceDto.category_id}" not found`);
      }
    }

    const service = this.serviceRepository.create(createServiceDto);
    return this.serviceRepository.save(service);
  }

  async findAll(options?: { categoryId?: string; activeOnly?: boolean }): Promise<Service[]> {
    const query = this.serviceRepository.createQueryBuilder('service')
      .leftJoinAndSelect('service.category', 'category');

    if (options?.categoryId) {
      query.andWhere('service.category_id = :categoryId', { categoryId: options.categoryId });
    }

    if (options?.activeOnly) {
      query.andWhere('service.is_active = :isActive', { isActive: true });
    }

    query.orderBy('service.display_order', 'ASC')
      .addOrderBy('service.created_at', 'ASC');

    return query.getMany();
  }

  async findOne(id: string): Promise<Service> {
    const service = await this.serviceRepository.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!service) {
      throw new NotFoundException(`Service with ID "${id}" not found`);
    }
    return service;
  }

  async update(id: string, updateServiceDto: UpdateServiceDto): Promise<Service> {
    const service = await this.findOne(id);

    if (updateServiceDto.category_id && updateServiceDto.category_id !== service.category_id) {
      const category = await this.categoryRepository.findOne({
        where: { id: updateServiceDto.category_id },
      });
      if (!category) {
        throw new NotFoundException(`Service category with ID "${updateServiceDto.category_id}" not found`);
      }
    }

    Object.assign(service, updateServiceDto);
    return this.serviceRepository.save(service);
  }

  async remove(id: string): Promise<void> {
    const service = await this.findOne(id);
    await this.serviceRepository.remove(service);
  }
}
