import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from '@/database/entities/payment.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>,
  ) {}

  async createPayment(orderId: string, createData: any) {
    // Check if payment already exists for order
    const existingPayment = await this.paymentRepository.findOne({
      where: { orderId },
    });

    if (existingPayment && existingPayment.paymentStatus === 'completed') {
      throw new BadRequestException('Payment already completed for this order');
    }

    const payment = this.paymentRepository.create({
      orderId,
      ...createData,
      paymentStatus: 'pending',
      escrowStatus: 'held',
    });

    return await this.paymentRepository.save(payment);
  }

  async getPayment(paymentId: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
      relations: ['order'],
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    return payment;
  }

  async getOrderPayment(orderId: string) {
    const payment = await this.paymentRepository.findOne({
      where: { orderId },
    });

    return payment;
  }

  async updatePaymentStatus(paymentId: string, status: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    payment.paymentStatus = status;
    return await this.paymentRepository.save(payment);
  }

  async releaseEscrow(paymentId: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.escrowStatus !== 'held') {
      throw new BadRequestException('Payment is not in escrow');
    }

    payment.escrowStatus = 'released';
    payment.paymentStatus = 'completed';
    return await this.paymentRepository.save(payment);
  }

  async refundPayment(paymentId: string, refundAmount?: number) {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    payment.escrowStatus = 'refunded';
    payment.paymentStatus = 'cancelled';
    if (refundAmount) {
      payment.amount = refundAmount;
    }

    return await this.paymentRepository.save(payment);
  }

  async getPaymentsByStatus(status: string, limit = 20, offset = 0) {
    const [payments, total] = await this.paymentRepository.findAndCount({
      where: { paymentStatus: status },
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return {
      data: payments,
      total,
      limit,
      offset,
    };
  }
}
