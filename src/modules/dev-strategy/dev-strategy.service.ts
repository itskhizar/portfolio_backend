import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DevelopmentPhase } from './entities/development-phase.entity';
import { DevelopmentStep } from './entities/development-step.entity';
import { DevelopmentStrategy } from './entities/development-strategy.entity';
import { CreatePhaseDto } from './dto/create-phase.dto';
import { UpdatePhaseDto } from './dto/update-phase.dto';
import { CreateStepDto } from './dto/create-step.dto';
import { UpdateStepDto } from './dto/update-step.dto';

@Injectable()
export class DevStrategyService {
  constructor(
    @InjectRepository(DevelopmentPhase)
    private readonly phaseRepository: Repository<DevelopmentPhase>,
    @InjectRepository(DevelopmentStep)
    private readonly stepRepository: Repository<DevelopmentStep>,
    @InjectRepository(DevelopmentStrategy)
    private readonly strategyRepository: Repository<DevelopmentStrategy>,
  ) {}

  // ── Phases ───────────────────────────────────────────────────────────────

  async findAll(): Promise<DevelopmentPhase[]> {
    return this.phaseRepository.find({
      relations: { steps: { strategies: true } },
      order: { display_order: 'ASC' },
    });
  }

  async findOne(id: string): Promise<DevelopmentPhase> {
    const phase = await this.phaseRepository.findOne({
      where: { id },
      relations: { steps: { strategies: true } },
    });
    if (!phase) throw new NotFoundException(`Phase ${id} not found`);
    return phase;
  }

  async createPhase(dto: CreatePhaseDto): Promise<DevelopmentPhase> {
    const phase = this.phaseRepository.create(dto);
    return this.phaseRepository.save(phase);
  }

  async updatePhase(id: string, dto: UpdatePhaseDto): Promise<DevelopmentPhase> {
    const phase = await this.phaseRepository.findOne({ where: { id } });
    if (!phase) throw new NotFoundException(`Phase ${id} not found`);
    Object.assign(phase, dto);
    await this.phaseRepository.save(phase);
    return this.findOne(id);
  }

  async deletePhase(id: string): Promise<void> {
    const phase = await this.phaseRepository.findOne({ where: { id } });
    if (!phase) throw new NotFoundException(`Phase ${id} not found`);
    await this.phaseRepository.remove(phase);
  }

  // ── Steps ────────────────────────────────────────────────────────────────

  async createStep(dto: CreateStepDto): Promise<DevelopmentStep> {
    const phase = await this.phaseRepository.findOne({ where: { id: dto.phase_id } });
    if (!phase) throw new NotFoundException(`Phase ${dto.phase_id} not found`);
    const step = this.stepRepository.create(dto);
    return this.stepRepository.save(step);
  }

  async updateStep(id: string, dto: UpdateStepDto): Promise<DevelopmentStep> {
    const step = await this.stepRepository.findOne({ where: { id }, relations: { strategies: true } });
    if (!step) throw new NotFoundException(`Step ${id} not found`);
    Object.assign(step, dto);
    return this.stepRepository.save(step);
  }

  async deleteStep(id: string): Promise<void> {
    const step = await this.stepRepository.findOne({ where: { id } });
    if (!step) throw new NotFoundException(`Step ${id} not found`);
    await this.stepRepository.remove(step);
  }

  // ── Strategies ───────────────────────────────────────────────────────────

  async createStrategy(stepId: string, strategyText: string, displayOrder = 0): Promise<DevelopmentStrategy> {
    const step = await this.stepRepository.findOne({ where: { id: stepId } });
    if (!step) throw new NotFoundException(`Step ${stepId} not found`);
    const strategy = this.strategyRepository.create({
      step_id: stepId,
      strategy_text: strategyText,
      display_order: displayOrder,
    });
    return this.strategyRepository.save(strategy);
  }

  async updateStrategy(id: string, strategyText: string): Promise<DevelopmentStrategy> {
    const strategy = await this.strategyRepository.findOne({ where: { id } });
    if (!strategy) throw new NotFoundException(`Strategy ${id} not found`);
    strategy.strategy_text = strategyText;
    return this.strategyRepository.save(strategy);
  }

  async deleteStrategy(id: string): Promise<void> {
    const strategy = await this.strategyRepository.findOne({ where: { id } });
    if (!strategy) throw new NotFoundException(`Strategy ${id} not found`);
    await this.strategyRepository.remove(strategy);
  }
}
