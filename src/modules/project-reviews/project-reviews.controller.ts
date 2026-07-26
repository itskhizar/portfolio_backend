import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ProjectReviewsService } from './project-reviews.service';
import { CreateProjectReviewDto, ModerateProjectReviewDto } from './project-reviews.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';

@ApiTags('project-reviews')
@Controller('project-reviews')
export class ProjectReviewsController {
  constructor(private readonly service: ProjectReviewsService) {}

  @Post()
  @ApiOperation({ summary: 'Submit a project review' })
  create(@Body() dto: CreateProjectReviewDto) {
    return this.service.create(dto);
  }

  @Get('public')
  @ApiOperation({ summary: 'List approved project reviews (public)' })
  findApproved() {
    return this.service.findApproved();
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'List project reviews (Admin only)' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get a review by ID (Admin only)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id/moderate')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Moderate a review (Admin only)' })
  moderate(@Param('id', ParseUUIDPipe) id: string, @Body() dto: ModerateProjectReviewDto) {
    return this.service.moderate(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a review (Admin only)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }
}
