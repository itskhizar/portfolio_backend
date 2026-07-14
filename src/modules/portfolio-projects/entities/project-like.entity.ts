import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { PortfolioProject } from './portfolio-project.entity';

@Entity({ name: 'project_likes' })
export class ProjectLike {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  project_id: string;

  @ManyToOne(() => PortfolioProject, (project) => project.likes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: PortfolioProject;

  @Column({ type: 'varchar', length: 255, nullable: true })
  visitor_fingerprint?: string;

  @Column({ type: 'varchar', length: 45, nullable: true })
  ip_address?: string;

  @CreateDateColumn({ name: 'liked_at', type: 'timestamptz' })
  liked_at: Date;
}
