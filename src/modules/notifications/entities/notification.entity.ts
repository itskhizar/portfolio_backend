import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { NotificationType, NotificationTarget } from '../../../common/enums';

@Entity({ name: 'notifications' })
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  target_user_id: string;

  @Column({ type: 'enum', enum: NotificationTarget, name: 'target_role' })
  target: NotificationTarget;

  @Column({ type: 'enum', enum: NotificationType })
  type: NotificationType;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  message?: string;

  @Column({ type: 'boolean', default: false })
  is_read: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  read_at?: Date;

  @Column({ type: 'text', nullable: true })
  action_url?: string;

  @Column({ type: 'uuid', nullable: true })
  related_id?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
