import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Seller } from './seller.entity';
import { Product } from './product.entity';
import { Payment } from './payment.entity';
import { Delivery } from './delivery.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  buyerId: string;

  @Column({ type: 'uuid' })
  sellerId: string;

  @Column({ type: 'uuid' })
  productId: string;

  @Column({ type: 'varchar' })
  orderNumber: string;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryFee: number;

  @Column({ type: 'enum', enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending' })
  status: string;

  @Column({ type: 'varchar', nullable: true })
  deliveryAddress: string;

  @Column({ type: 'varchar', nullable: true })
  deliveryCity: string;

  @Column({ type: 'varchar', nullable: true })
  deliveryPhone: string;

  @Column({ type: 'text', nullable: true })
  specialInstructions: string;

  @Column({ type: 'enum', enum: ['pending', 'completed', 'disputed'], default: 'pending' })
  paymentStatus: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.purchasedOrders)
  @JoinColumn({ name: 'buyerId' })
  buyer: User;

  @ManyToOne(() => Seller, (seller) => seller.sellerOrders)
  @JoinColumn({ name: 'sellerId' })
  seller: Seller;

  @ManyToOne(() => Product, (product) => product.orders)
  @JoinColumn({ name: 'productId' })
  product: Product;

  @OneToOne(() => Payment, (payment) => payment.order, { nullable: true })
  payment: Payment;

  @OneToOne(() => Delivery, (delivery) => delivery.order, { nullable: true })
  delivery: Delivery;
}
