import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '@/database/entities/order.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async createOrder(buyerId: string, createData: any) {
    const orderNumber = `ORD-${Date.now()}-${uuidv4().substring(0, 8)}`;

    const order = this.orderRepository.create({
      buyerId,
      orderNumber,
      ...createData,
      status: 'pending',
      paymentStatus: 'pending',
    });

    return await this.orderRepository.save(order);
  }

  async getOrder(orderId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['buyer', 'seller', 'product', 'payment', 'delivery'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async getBuyerOrders(buyerId: string, limit = 20, offset = 0) {
    const [orders, total] = await this.orderRepository.findAndCount({
      where: { buyerId },
      relations: ['seller', 'product'],
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return {
      data: orders,
      total,
      limit,
      offset,
    };
  }

  async getSellerOrders(sellerId: string, limit = 20, offset = 0) {
    const [orders, total] = await this.orderRepository.findAndCount({
      where: { sellerId },
      relations: ['buyer', 'product'],
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return {
      data: orders,
      total,
      limit,
      offset,
    };
  }

  async updateOrderStatus(orderId: string, status: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = status;
    return await this.orderRepository.save(order);
  }

  async cancelOrder(orderId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== 'pending') {
      throw new BadRequestException('Only pending orders can be cancelled');
    }

    order.status = 'cancelled';
    return await this.orderRepository.save(order);
  }

  async getOrdersByStatus(status: string, limit = 20, offset = 0) {
    const [orders, total] = await this.orderRepository.findAndCount({
      where: { status },
      relations: ['buyer', 'seller', 'product'],
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return {
      data: orders,
      total,
      limit,
      offset,
    };
  }
}
