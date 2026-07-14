import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, OneToMany,
} from 'typeorm';
import { DevelopmentPhase } from './development-phase.entity';
import { DevelopmentStrategy } from './development-strategy.entity';

@Entity({ name: 'development_steps' })
export class DevelopmentStep {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  phase_id: string;

  @ManyToOne(() => DevelopmentPhase, (phase) => phase.steps, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'phase_id' })
  phase: DevelopmentPhase;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'integer', default: 0 })
  display_order: number;

  @OneToMany(() => DevelopmentStrategy, (strategy) => strategy.step, { cascade: true })
  strategies: DevelopmentStrategy[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
