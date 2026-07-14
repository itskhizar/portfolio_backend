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
import { ProjectStatus } from '../../../common/enums';
import { User } from '../../users/entities/user.entity';
import { ProjectRequest } from '../../project-requests/entities/project-request.entity';

@Entity({ name: 'client_projects' })
export class ClientProject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  request_id?: string;

  @Column({ type: 'uuid', nullable: true })
  client_id?: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'text', array: true, default: '{}' })
  tech_stack?: string[];

  @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.PENDING })
  status: ProjectStatus;

  @Column({ type: 'date', nullable: true })
  start_date?: Date;

  @Column({ type: 'date', nullable: true })
  estimated_end_date?: Date;

  @Column({ type: 'date', nullable: true })
  actual_end_date?: Date;

  @Column({ type: 'int', default: 0 })
  completion_percentage: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  total_amount?: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, default: 0 })
  amount_paid?: string;

  @Column({ type: 'text', nullable: true })
  admin_notes?: string;

  @Column({ type: 'boolean', default: false })
  is_published_to_portfolio: boolean;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'client_id' })
  client?: User;

  @ManyToOne(() => ProjectRequest, { nullable: true })
  @JoinColumn({ name: 'request_id' })
  request?: ProjectRequest;

  @OneToMany(() => ProjectMilestone, (milestone) => milestone.project, { cascade: true })
  milestones?: ProjectMilestone[];

  @OneToMany(() => ProjectStatusUpdate, (update) => update.project, { cascade: true })
  status_updates?: ProjectStatusUpdate[];

  @OneToMany(() => ProjectFile, (file) => file.project, { cascade: true })
  files?: ProjectFile[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}

@Entity({ name: 'project_milestones' })
export class ProjectMilestone {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  project_id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'timestamptz', nullable: true })
  due_date?: Date;

  @Column({ type: 'boolean', default: false })
  is_completed: boolean;

  @Column({ type: 'date', nullable: true })
  completed_date?: Date;

  @Column({ type: 'int', default: 0 })
  display_order: number;

  @ManyToOne(() => ClientProject, (project) => project.milestones, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: ClientProject;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}

@Entity({ name: 'project_status_updates' })
export class ProjectStatusUpdate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  project_id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', name: 'message' })
  details: string;

  @Column({ type: 'enum', enum: ProjectStatus, nullable: true })
  status_at_time?: ProjectStatus;

  @Column({ type: 'boolean', default: false })
  sent_via_email: boolean;

  @Column({ type: 'uuid' })
  created_by: string;

  @ManyToOne(() => ClientProject, (project) => project.status_updates, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: ClientProject;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}

@Entity({ name: 'project_files' })
export class ProjectFile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  project_id: string;

  @Column({ type: 'uuid', nullable: true })
  uploaded_by?: string;

  @Column({ type: 'varchar', length: 255 })
  file_name: string;

  @Column({ type: 'text' })
  file_url: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  file_type?: string;

  @Column({ type: 'boolean', default: false })
  is_deliverable: boolean;

  @ManyToOne(() => ClientProject, (project) => project.files, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: ClientProject;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
