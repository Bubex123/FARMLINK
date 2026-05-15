import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Order } from './order.entity';

@Entity('disputes')
export class Dispute {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  orderId: string;

  @Column({ type: 'uuid' })
  reporterId: string;

  @Column({ type: 'enum', enum: ['payment_not_received', 'product_not_delivered', 'product_damaged', 'quality_issue', 'other'], default: 'other' })
  reason: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'simple-array', nullable: true })
  evidence: string[]; // image/document URLs

  @Column({ type: 'enum', enum: ['open', 'under_review', 'resolved', 'closed'], default: 'open' })
  status: string;

  @Column({ type: 'enum', enum: ['pending', 'buyer_favor', 'seller_favor', 'no_action'], default: 'pending' })
  resolution: string;

  @Column({ type: 'text', nullable: true })
  adminNotes: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  refundAmount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Order)
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'reporterId' })
  reporter: User;
}
