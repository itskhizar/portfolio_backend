import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn,
} from 'typeorm';
import { DevelopmentStep } from './development-step.entity';

@Entity({ name: 'development_strategies' })
export class DevelopmentStrategy {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  step_id: string;

  @ManyToOne(() => DevelopmentStep, (step) => step.strategies, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'step_id' })
  step: DevelopmentStep;

  @Column({ type: 'text' })
  strategy_text: string;

  @Column({ type: 'integer', default: 0 })
  display_order: number;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
