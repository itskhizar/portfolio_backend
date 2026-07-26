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
  Query,
  Ip,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { PortfolioProjectsService } from './portfolio-projects.service';
import { CreatePortfolioProjectDto } from './dto/create-project.dto';
import { UpdatePortfolioProjectDto } from './dto/update-project.dto';
import { LikeProjectDto } from './dto/like-project.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, ProjectCategory } from '../../common/enums';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('portfolio-projects')
@Controller('portfolio-projects')
export class PortfolioProjectsController {
  constructor(private readonly projectsService: PortfolioProjectsService) { }

  @Get()
  @Public()
  @ApiOperation({ summary: 'Retrieve portfolio projects (Public)' })
  @ApiQuery({ name: 'category', required: false, enum: ProjectCategory })
  @ApiQuery({ name: 'featuredOnly', required: false, type: Boolean })
  @ApiQuery({ name: 'publishedOnly', required: false, type: Boolean })
  findAll(
    @Query('category') category?: ProjectCategory,
    @Query('featuredOnly') featuredOnly?: string,
    @Query('publishedOnly') publishedOnly?: string,
  ) {
    const isFeatured = featuredOnly === 'true';
    // If not specified, default publishedOnly to true for visitors, but allow admins to see unpublished projects
    const isPublished = publishedOnly !== 'false';

    return this.projectsService.findAll({
      category,
      featuredOnly: isFeatured,
      publishedOnly: isPublished,
    });
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Retrieve a portfolio project by ID (Public)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.projectsService.findOne(id);
  }

  @Post(':id/like')
  @Public()
  @ApiOperation({ summary: 'Like a portfolio project (Public)' })
  like(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() likeDto: LikeProjectDto,
    @Ip() ip: string,
  ) {
    const fingerprint = likeDto.visitor_fingerprint || likeDto.fingerprint || '';
    return this.projectsService.like(id, fingerprint, ip);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new portfolio project (Admin only)' })
  create(@Body() createDto: CreatePortfolioProjectDto) {
    return this.projectsService.create(createDto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a portfolio project (Admin only)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateDto: UpdatePortfolioProjectDto) {
    return this.projectsService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a portfolio project (Admin only)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.projectsService.remove(id);
  }
}
