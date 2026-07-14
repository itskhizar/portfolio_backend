import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AnalyticsEventsService } from './analytics-events.service';
import { CreateAnalyticsEventDto } from './analytics-events.dto';

@ApiTags('analytics-events')
@Controller('analytics-events')
export class AnalyticsEventsController {
  constructor(private readonly analyticsEventsService: AnalyticsEventsService) {}

  @Post()
  create(@Body() dto: CreateAnalyticsEventDto) {
    return this.analyticsEventsService.create(dto);
  }

  @Get()
  findAll() {
    return this.analyticsEventsService.findAll();
  }

  @Get('type/:eventType')
  findByType(@Param('eventType') eventType: string) {
    return this.analyticsEventsService.findByType(eventType);
  }
}
