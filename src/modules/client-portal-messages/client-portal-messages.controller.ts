import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ClientPortalMessagesService } from './client-portal-messages.service';
import { CreateClientPortalMessageDto } from './client-portal-messages.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('client-portal-messages')
@Controller('client-portal-messages')
export class ClientPortalMessagesController {
  constructor(private readonly clientPortalMessagesService: ClientPortalMessagesService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  create(@Body() dto: CreateClientPortalMessageDto, @CurrentUser() user: any) {
    return this.clientPortalMessagesService.create({
      ...dto,
      sender_id: dto.sender_id || user?.userId,
      message: dto.message || dto.content || '',
    });
  }

  @Get('project/:projectId')
  findByProject(@Param('projectId') projectId: string) {
    return this.clientPortalMessagesService.findByProject(projectId);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  findByQuery(@Query('projectId') projectId?: string) {
    if (!projectId) return [];
    return this.clientPortalMessagesService.findByProject(projectId);
  }

  @Patch(':id/read')
  markRead(@Param('id') id: string) {
    return this.clientPortalMessagesService.markRead(id);
  }
}
