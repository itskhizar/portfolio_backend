import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ProjectCategory } from '../../../common/enums';
import { ProjectLike } from './project-like.entity';

@Entity({ name: 'portfolio_projects' })
export class PortfolioProject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  source_project_id?: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  short_description?: string;

  @Column({ type: 'text', nullable: true })
  full_description?: string;

  @Column({ type: 'text', array: true, default: '{}' })
  tech_stack: string[];

  @Column({ type: 'enum', enum: ProjectCategory, default: ProjectCategory.WEB_APP })
  category: ProjectCategory;

  @Column({ type: 'text', nullable: true })
  live_url?: string;

  @Column({ type: 'text', nullable: true })
  github_url?: string;

  @Column({ type: 'text', nullable: true })
  thumbnail_url?: string;

  @Column({ type: 'text', array: true, default: '{}' })
  gallery_urls: string[];

  @Column({ type: 'boolean', default: false })
  is_featured: boolean;

  @Column({ type: 'boolean', default: false })
  is_published: boolean;

  @Column({ type: 'integer', default: 0 })
  likes_count: number;

  @Column({ type: 'integer', default: 0 })
  display_order: number;

  @OneToMany(() => ProjectLike, (like) => like.project)
  likes: ProjectLike[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
