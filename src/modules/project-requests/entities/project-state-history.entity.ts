import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ProjectRequest } from './project-request.entity';
import { ProjectStatus } from '../../../common/enums';

@Entity({ name: 'project_state_history' })
export class ProjectStateHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  request_id: string;

  @Column({ type: 'enum', enum: ProjectStatus, nullable: true })
  from_state?: ProjectStatus;

  @Column({ type: 'enum', enum: ProjectStatus })
  to_state: ProjectStatus;

  @Column({ type: 'uuid', nullable: true })
  changed_by?: string;

  @Column({ type: 'text', nullable: true })
  note?: string;

  @ManyToOne(() => ProjectRequest, (request) => request.state_history, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'request_id' })
  request: ProjectRequest;

  @CreateDateColumn({ type: 'timestamptz' })
  changed_at: Date;
}
