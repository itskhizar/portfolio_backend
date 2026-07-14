import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ProjectStateHistory } from './project-state-history.entity';
import { ProjectStatus } from '../../../common/enums';
import { ServiceCategory } from '../../service-categories/entities/service-category.entity';

@Entity({ name: 'project_requests' })
export class ProjectRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  client_name: string;

  @Column({ type: 'varchar', length: 255 })
  client_email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  client_phone?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  client_company?: string;

  @Column({ type: 'varchar', length: 255 })
  project_title: string;

  @Column({ type: 'text', nullable: true })
  project_description?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  budget_range?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  timeline_expectation?: string;

  @Column({ type: 'uuid', nullable: true })
  category_id?: string;

  @ManyToOne(() => ServiceCategory, { nullable: true })
  @JoinColumn({ name: 'category_id' })
  service_category?: ServiceCategory;

  @Column({ type: 'jsonb', nullable: true })
  custom_field_data?: Record<string, any>;

  @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.PENDING })
  status: ProjectStatus;

  @Column({ type: 'uuid', nullable: true })
  created_user_id?: string;

  @Column({ type: 'text', nullable: true })
  admin_notes?: string;

  @OneToMany(() => ProjectStateHistory, (history) => history.request, { cascade: true })
  state_history?: ProjectStateHistory[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
