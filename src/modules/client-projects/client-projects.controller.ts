import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseUUIDPipe,
  ForbiddenException,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ClientProjectsService } from './client-projects.service';
import {
  CreateClientProjectDto,
  UpdateClientProjectDto,
  CreateProjectMilestoneDto,
  UpdateProjectMilestoneDto,
  CreateProjectStatusUpdateDto,
  CreateProjectFileDto,
  UpdateProjectFileDto,
} from './client-projects.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('client-projects')
@Controller('client-projects')
export class ClientProjectsController {
  constructor(private readonly service: ClientProjectsService) {}

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  @ApiOperation({ summary: 'List client projects (Admin/Client)' })
  findAll(@CurrentUser() user: any) {
    if (user.role === UserRole.CLIENT) {
      return this.service.findAllForClient(user.userId);
    }
    return this.service.findAll();
  }

  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  @ApiOperation({ summary: 'Get a client project by ID (Admin/Client)' })
  async findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: any) {
    const project = await this.service.findOne(id);
    if (user.role === UserRole.CLIENT && project.client_id !== user.userId) {
      throw new ForbiddenException('You do not have permission to view this project.');
    }
    return project;
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a client project (Admin only)' })
  create(@Body() dto: CreateClientProjectDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a client project (Admin only)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateClientProjectDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a client project (Admin only)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }

  @Get(':id/milestones')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  listMilestones(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.listMilestones(id);
  }

  @Post(':id/milestones')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  addMilestone(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CreateProjectMilestoneDto) {
    return this.service.addMilestone(id, dto);
  }

  @Patch(':projectId/milestones/:milestoneId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  updateMilestone(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('milestoneId', ParseUUIDPipe) milestoneId: string,
    @Body() dto: UpdateProjectMilestoneDto,
  ) {
    return this.service.updateMilestone(milestoneId, dto);
  }

  @Delete(':projectId/milestones/:milestoneId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  removeMilestone(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('milestoneId', ParseUUIDPipe) milestoneId: string,
  ) {
    return this.service.removeMilestone(milestoneId);
  }

  @Get(':id/status-updates')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  listStatusUpdates(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.listStatusUpdates(id);
  }

  @Get(':id/updates')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  listUpdatesAlias(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.listStatusUpdates(id);
  }

  @Post(':id/status-updates')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  addStatusUpdate(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateProjectStatusUpdateDto,
    @CurrentUser() user: any,
  ) {
    return this.service.addStatusUpdate(id, dto, user.userId);
  }

  @Post(':id/updates')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  addUpdateAlias(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateProjectStatusUpdateDto,
    @CurrentUser() user: any,
  ) {
    return this.service.addStatusUpdate(id, dto, user.userId);
  }

  @Get(':id/files')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  listFiles(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.listFiles(id);
  }

  @Post(':id/files')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @UseInterceptors(FileInterceptor('file'))
  async addFile(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: any,
    @UploadedFile() file?: { originalname?: string; mimetype?: string; buffer?: Buffer },
  ) {
    const dto: CreateProjectFileDto = {
      file_name: body?.file_name || file?.originalname || 'upload.bin',
      file_url: body?.file_url || (file?.buffer ? `data:${file.mimetype};base64,${file.buffer.toString('base64')}` : ''),
      file_type: body?.file_type || file?.mimetype,
      is_deliverable: body?.is_deliverable === true || body?.is_deliverable === 'true',
    };
    return this.service.addFile(id, dto);
  }

  @Patch(':id/files/:fileId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  updateFile(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('fileId', ParseUUIDPipe) fileId: string,
    @Body() dto: UpdateProjectFileDto,
  ) {
    return this.service.updateFile(fileId, dto);
  }

  @Delete(':id/files/:fileId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  removeFile(@Param('id', ParseUUIDPipe) id: string, @Param('fileId', ParseUUIDPipe) fileId: string) {
    return this.service.removeFile(fileId);
  }
}
