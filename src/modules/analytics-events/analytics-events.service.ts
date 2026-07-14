import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalyticsEvent } from './entities/analytics-event.entity';
import { CreateAnalyticsEventDto } from './analytics-events.dto';
import { AnalyticsEventType } from '../../common/enums';

@Injectable()
export class AnalyticsEventsService {
  constructor(
    @InjectRepository(AnalyticsEvent)
    private readonly analyticsRepository: Repository<AnalyticsEvent>,
  ) {}

  async create(dto: CreateAnalyticsEventDto): Promise<AnalyticsEvent> {
    const event = this.analyticsRepository.create({
      event_type: dto.event_type,
      page_path: dto.page_path,
      related_id: dto.related_id,
      visitor_fingerprint: dto.visitor_fingerprint,
      ip_address: dto.ip_address,
      user_agent: dto.user_agent,
      referrer: dto.referrer,
    });
    return this.analyticsRepository.save(event);
  }

  async findAll(): Promise<AnalyticsEvent[]> {
    return this.analyticsRepository.find({ order: { created_at: 'DESC' } });
  }

  async findByType(eventType: string): Promise<AnalyticsEvent[]> {
    return this.analyticsRepository.find({
      where: { event_type: eventType as AnalyticsEventType },
      order: { created_at: 'DESC' },
    });
  }
}
