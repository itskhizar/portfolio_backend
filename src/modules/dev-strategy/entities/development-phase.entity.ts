import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn, OneToMany,
} from 'typeorm';
import { DevelopmentStep } from './development-step.entity';

@Entity({ name: 'development_phases' })
export class DevelopmentPhase {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'smallint', unique: true })
  phase_number: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  icon?: string;

  @Column({ type: 'varchar', length: 7, default: '#1E40AF' })
  color_hex: string;

  @Column({ type: 'integer', default: 0 })
  display_order: number;

  @OneToMany(() => DevelopmentStep, (step) => step.phase, { cascade: true })
  steps: DevelopmentStep[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
