import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ReviewStatus } from '../../../common/enums';

@Entity({ name: 'project_reviews' })
export class ProjectReview {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  reviewer_name: string;

  @Column({ type: 'varchar', length: 255 })
  reviewer_email: string;

  @Column({ type: 'int' })
  rating: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  project_category?: string;

  @Column({ type: 'text', name: 'review_text' })
  comment: string;

  @Column({ type: 'uuid', nullable: true })
  source_project_id?: string;

  @Column({ type: 'enum', enum: ReviewStatus, default: ReviewStatus.PENDING })
  status: ReviewStatus;

  @Column({ type: 'timestamp with time zone', nullable: true })
  approved_at?: Date;

  @Column({ type: 'boolean', default: false })
  edited_by_admin: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
