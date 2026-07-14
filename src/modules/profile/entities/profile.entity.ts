import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AvailabilityStatus } from '../../../common/enums';

@Entity({ name: 'profile' })
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  full_name: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  professional_title: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  tagline?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column({ type: 'text', nullable: true })
  resume_url?: string;

  @Column({ type: 'text', nullable: true })
  profile_image_url?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  location?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email_public?: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  whatsapp_number?: string;

  @Column({ type: 'text', nullable: true })
  linkedin_url?: string;

  @Column({ type: 'text', nullable: true })
  github_url?: string;

  @Column({ type: 'text', nullable: true })
  twitter_url?: string;

  @Column({ type: 'text', nullable: true })
  website_url?: string;

  @Column({
    type: 'enum',
    enum: AvailabilityStatus,
    default: AvailabilityStatus.AVAILABLE,
  })
  availability_status: AvailabilityStatus;

  @Column({ type: 'varchar', length: 100, default: 'Hire Me' })
  cta_primary_label: string;

  @Column({ type: 'varchar', length: 100, default: 'View Projects' })
  cta_secondary_label: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  meta_title?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  meta_description?: string;

  @Column({ type: 'text', nullable: true })
  og_image_url?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
