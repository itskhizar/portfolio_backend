import {
  Controller, Get, Post, Body, Patch,
  Param, Delete, UseGuards, ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JourneyService } from './journey.service';
import { CreateJourneyMilestoneDto } from './dto/create-milestone.dto';
import { UpdateJourneyMilestoneDto } from './dto/update-milestone.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('journey')
@Controller('journey')
export class JourneyController {
  constructor(private readonly journeyService: JourneyService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'Get all journey milestones (Public)' })
  findAll() { return this.journeyService.findAll(); }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a journey milestone by ID (Public)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) { return this.journeyService.findOne(id); }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a journey milestone (Admin)' })
  create(@Body() dto: CreateJourneyMilestoneDto) { return this.journeyService.create(dto); }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a journey milestone (Admin)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateJourneyMilestoneDto) {
    return this.journeyService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a journey milestone (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) { return this.journeyService.remove(id); }
}
