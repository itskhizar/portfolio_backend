import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, ParseUUIDPipe, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DevStrategyService } from './dev-strategy.service';
import { CreatePhaseDto } from './dto/create-phase.dto';
import { UpdatePhaseDto } from './dto/update-phase.dto';
import { CreateStepDto } from './dto/create-step.dto';
import { UpdateStepDto } from './dto/update-step.dto';
import { CreateStrategyDto } from './dto/create-strategy.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';

@ApiTags('dev-strategy')
@Controller('dev-strategy')
export class DevStrategyController {
  constructor(private readonly service: DevStrategyService) {}

  // ── Public read endpoints ───────────────────────────────────────────────

  @Get()
  @ApiOperation({ summary: 'List all development phases with steps and strategies (public)' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single phase by ID (public)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  // ── Phase CRUD (Admin) ──────────────────────────────────────────────────

  @Post('phases')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new development phase (Admin only)' })
  createPhase(@Body() dto: CreatePhaseDto) {
    return this.service.createPhase(dto);
  }

  @Patch('phases/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a development phase (Admin only)' })
  updatePhase(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePhaseDto) {
    return this.service.updatePhase(id, dto);
  }

  @Delete('phases/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a development phase (Admin only)' })
  deletePhase(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.deletePhase(id);
  }

  // ── Step CRUD (Admin) ───────────────────────────────────────────────────

  @Post('steps')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a step inside a phase (Admin only)' })
  createStep(@Body() dto: CreateStepDto) {
    return this.service.createStep(dto);
  }

  @Patch('steps/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a development step (Admin only)' })
  updateStep(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateStepDto) {
    return this.service.updateStep(id, dto);
  }

  @Delete('steps/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a development step (Admin only)' })
  deleteStep(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.deleteStep(id);
  }

  // ── Strategy CRUD (Admin) ───────────────────────────────────────────────

  @Post('steps/:stepId/strategies')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Add a strategy guideline to a step (Admin only)' })
  createStrategy(
    @Param('stepId', ParseUUIDPipe) stepId: string,
    @Body() dto: CreateStrategyDto,
  ) {
    return this.service.createStrategy(stepId, dto.strategy_text, dto.display_order);
  }

  @Patch('strategies/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a strategy guideline text (Admin only)' })
  updateStrategy(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateStrategyDto,
  ) {
    return this.service.updateStrategy(id, dto.strategy_text);
  }

  @Delete('strategies/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a strategy guideline (Admin only)' })
  deleteStrategy(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.deleteStrategy(id);
  }
}
