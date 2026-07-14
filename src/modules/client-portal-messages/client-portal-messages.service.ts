import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ClientPortalMessage } from './entities/client-portal-message.entity';
import { CreateClientPortalMessageDto } from './client-portal-messages.dto';
import { User } from '../users/entities/user.entity';
import { serializePortalMessage } from '../../common/utils/api-serializers';

@Injectable()
export class ClientPortalMessagesService {
  constructor(
    @InjectRepository(ClientPortalMessage)
    private readonly messageRepository: Repository<ClientPortalMessage>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateClientPortalMessageDto): Promise<any> {
    const message = this.messageRepository.create({
      project_id: dto.project_id,
      sender_id: dto.sender_id,
      message: dto.message || dto.content || '',
      is_read: false,
    });
    const saved = await this.messageRepository.save(message);
    const sender = dto.sender_id
      ? await this.userRepository.findOne({ where: { id: dto.sender_id } })
      : null;
    return serializePortalMessage(saved, sender);
  }

  async findByProject(projectId: string) {
    if (!projectId) return [];
    const messages = await this.messageRepository.find({
      where: { project_id: projectId },
      order: { created_at: 'ASC' },
    });
    const senderIds = [...new Set(messages.map((m) => m.sender_id))];
    const senders = senderIds.length
      ? await this.userRepository.find({ where: { id: In(senderIds) } })
      : [];
    const senderMap = new Map(senders.map((s) => [s.id, s]));
    return messages.map((m) => serializePortalMessage(m, senderMap.get(m.sender_id)));
  }

  async findOne(id: string): Promise<ClientPortalMessage> {
    const message = await this.messageRepository.findOne({ where: { id } });
    if (!message) {
      throw new NotFoundException(`Portal message with ID ${id} not found`);
    }
    return message;
  }

  async markRead(id: string) {
    const message = await this.findOne(id);
    message.is_read = true;
    message.read_at = new Date();
    return this.messageRepository.save(message);
  }
}
