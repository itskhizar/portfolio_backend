import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactMessage } from './entities/contact-message.entity';
import { CreateContactMessageDto } from './contact-messages.dto';
import { MessageSource } from '../../common/enums';

@Injectable()
export class ContactMessagesService {
  constructor(
    @InjectRepository(ContactMessage)
    private readonly contactRepository: Repository<ContactMessage>,
  ) {}

  async create(createDto: CreateContactMessageDto): Promise<ContactMessage> {
    const message = this.contactRepository.create({
      ...createDto,
      source: createDto.source ?? MessageSource.CONTACT,
      is_read: false,
    });
    return this.contactRepository.save(message as ContactMessage);
  }

  async findAll(): Promise<ContactMessage[]> {
    return this.contactRepository.find({ order: { created_at: 'DESC' } });
  }

  async findOne(id: string): Promise<ContactMessage> {
    const message = await this.contactRepository.findOne({ where: { id } });
    if (!message) {
      throw new NotFoundException(`Contact message with ID ${id} not found`);
    }
    return message;
  }

  async markRead(id: string): Promise<ContactMessage> {
    const message = await this.findOne(id);
    message.is_read = true;
    return this.contactRepository.save(message);
  }
}
