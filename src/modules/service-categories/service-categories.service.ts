import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ServiceCategory } from './entities/service-category.entity';
import { CreateServiceCategoryDto } from './dto/create-category.dto';
import { UpdateServiceCategoryDto } from './dto/update-category.dto';

@Injectable()
export class ServiceCategoriesService {
  constructor(
    @InjectRepository(ServiceCategory)
    private readonly categoryRepository: Repository<ServiceCategory>,
  ) {}

  async create(createDto: CreateServiceCategoryDto): Promise<ServiceCategory> {
    const existing = await this.categoryRepository.findOne({
      where: { slug: createDto.slug },
    });
    if (existing) {
      throw new ConflictException(`Category with slug ${createDto.slug} already exists`);
    }
    const category = this.categoryRepository.create(createDto);
    return this.categoryRepository.save(category);
  }

  async findAll(activeOnly = false): Promise<ServiceCategory[]> {
    const findOptions: any = {
      order: { display_order: 'ASC', name: 'ASC' },
      relations: { services: true },
    };
    if (activeOnly) {
      findOptions.where = { is_active: true };
    }
    return this.categoryRepository.find(findOptions);
  }

  async findOne(id: string): Promise<ServiceCategory> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: { services: true },
    });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
    return category;
  }

  async findBySlug(slug: string): Promise<ServiceCategory> {
    const category = await this.categoryRepository.findOne({
      where: { slug, is_active: true },
      relations: { services: true },
    });
    if (!category) {
      throw new NotFoundException(`Category with slug ${slug} not found`);
    }
    return category;
  }

  async update(id: string, updateDto: UpdateServiceCategoryDto): Promise<ServiceCategory> {
    const category = await this.findOne(id);
    if (updateDto.slug && updateDto.slug !== category.slug) {
      const existing = await this.categoryRepository.findOne({
        where: { slug: updateDto.slug },
      });
      if (existing) {
        throw new ConflictException(`Category with slug ${updateDto.slug} already exists`);
      }
    }
    Object.assign(category, updateDto);
    return this.categoryRepository.save(category);
  }

  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    await this.categoryRepository.remove(category);
  }
}
