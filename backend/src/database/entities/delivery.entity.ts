import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from './order.entity';

@Entity('deliveries')
export class Delivery {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  orderId: string;

  @Column({ type: 'uuid', nullable: true })
  riderId: string;

  @Column({ type: 'varchar' })
  trackingNumber: string;

  @Column({ type: 'enum', enum: ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered', 'failed'], default: 'pending' })
  status: string;

  @Column({ type: 'varchar', nullable: true })
  riderName: string;

  @Column({ type: 'varchar', nullable: true })
  riderPhone: string;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  currentLatitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  currentLongitude: number;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  pickupLatitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  pickupLongitude: number;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  deliveryLatitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  deliveryLongitude: number;

  @Column({ type: 'datetime', nullable: true })
  estimatedDeliveryTime: Date;

  @Column({ type: 'datetime', nullable: true })
  actualDeliveryTime: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryFee: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne(() => Order, (order) => order.delivery)
  @JoinColumn({ name: 'orderId' })
  order: Order;
}
