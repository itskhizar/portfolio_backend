import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProjectRequestsService } from './project-requests.service';
import { CreateProjectRequestDto } from './dto/create-project-request.dto';
import { UpdateProjectRequestDto } from './dto/update-project-request.dto';
import { ChangeRequestStatusDto } from './dto/change-request-status.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, ProjectStatus } from '../../common/enums';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('project-requests')
@Controller('project-requests')
export class ProjectRequestsController {
  constructor(private readonly service: ProjectRequestsService) {}

  @Post()
  @Public()
  @ApiOperation({ summary: 'Submit a new project request' })
  create(@Body() createDto: CreateProjectRequestDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'List project requests (Admin only)' })
  @ApiQuery({ name: 'status', required: false, enum: ProjectStatus })
  @ApiQuery({ name: 'clientEmail', required: false, type: String })
  findAll(@Query('status') status?: ProjectStatus, @Query('clientEmail') clientEmail?: string) {
    return this.service.findAll({ status, clientEmail });
  }

  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get a project request by ID (Admin only)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a project request (Admin only)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateDto: UpdateProjectRequestDto, @CurrentUser() user: any) {
    return this.service.update(id, updateDto, user?.userId);
  }

  @Patch(':id/status')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Change status on a project request and record history (Admin only)' })
  changeStatus(@Param('id', ParseUUIDPipe) id: string, @Body() statusDto: ChangeRequestStatusDto, @CurrentUser() user: any) {
    return this.service.changeStatus(id, { ...statusDto, changed_by: statusDto.changed_by || user?.userId });
  }
}
