import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { AnalyticsEventType } from '../../../common/enums';

@Entity({ name: 'analytics_events' })
export class AnalyticsEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: AnalyticsEventType })
  event_type: AnalyticsEventType;

  @Column({ type: 'varchar', length: 500, nullable: true })
  page_path?: string;

  @Column({ type: 'uuid', nullable: true })
  related_id?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  visitor_fingerprint?: string;

  @Column({ type: 'varchar', length: 45, nullable: true })
  ip_address?: string;

  @Column({ type: 'text', nullable: true })
  user_agent?: string;

  @Column({ type: 'text', nullable: true })
  referrer?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
