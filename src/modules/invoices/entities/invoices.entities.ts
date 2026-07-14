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
import { InvoiceStatus } from '../../../common/enums';

@Entity({ name: 'invoices' })
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  project_id?: string;

  @Column({ type: 'uuid', nullable: true })
  client_id?: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  invoice_number: string;

  @Column({ type: 'enum', enum: InvoiceStatus, default: InvoiceStatus.DRAFT })
  status: InvoiceStatus;

  @Column({ type: 'numeric', precision: 12, scale: 2, default: 0 })
  subtotal: string;

  @Column({ type: 'numeric', precision: 5, scale: 2, default: 0 })
  tax_rate: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, default: 0 })
  tax_amount: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, default: 0 })
  discount_amount: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, default: 0 })
  total_amount: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  shareable_link_token?: string;

  @Column({ type: 'timestamptz', nullable: true })
  due_date?: Date;

  @Column({ type: 'timestamptz', nullable: true })
  paid_at?: Date;

  @OneToMany(() => InvoiceItem, (item) => item.invoice, { cascade: true })
  items?: InvoiceItem[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}

@Entity({ name: 'invoice_items' })
export class InvoiceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  invoice_id: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  unit_price: string;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  total_price: string;

  @Column({ type: 'int', default: 0 })
  display_order: number;

  @ManyToOne(() => Invoice, (invoice) => invoice.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'invoice_id' })
  invoice: Invoice;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
