import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Delivery } from '@/database/entities/delivery.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class DeliveriesService {
  constructor(
    @InjectRepository(Delivery)
    private deliveryRepository: Repository<Delivery>,
  ) {}

  async createDelivery(orderId: string, createData: any) {
    const trackingNumber = `TRK-${Date.now()}-${uuidv4().substring(0, 8)}`;

    const delivery = this.deliveryRepository.create({
      orderId,
      trackingNumber,
      ...createData,
      status: 'pending',
    });

    return await this.deliveryRepository.save(delivery);
  }

  async getDelivery(deliveryId: string) {
    const delivery = await this.deliveryRepository.findOne({
      where: { id: deliveryId },
      relations: ['order'],
    });

    if (!delivery) {
      throw new NotFoundException('Delivery not found');
    }

    return delivery;
  }

  async getOrderDelivery(orderId: string) {
    const delivery = await this.deliveryRepository.findOne({
      where: { orderId },
    });

    return delivery;
  }

  async updateDeliveryStatus(deliveryId: string, status: string) {
    const delivery = await this.deliveryRepository.findOne({
      where: { id: deliveryId },
    });

    if (!delivery) {
      throw new NotFoundException('Delivery not found');
    }

    delivery.status = status;

    if (status === 'delivered') {
      delivery.actualDeliveryTime = new Date();
    }

    return await this.deliveryRepository.save(delivery);
  }

  async updateDeliveryLocation(deliveryId: string, latitude: number, longitude: number) {
    const delivery = await this.deliveryRepository.findOne({
      where: { id: deliveryId },
    });

    if (!delivery) {
      throw new NotFoundException('Delivery not found');
    }

    delivery.currentLatitude = latitude;
    delivery.currentLongitude = longitude;

    return await this.deliveryRepository.save(delivery);
  }

  async assignRider(deliveryId: string, riderId: string, riderName: string, riderPhone: string) {
    const delivery = await this.deliveryRepository.findOne({
      where: { id: deliveryId },
    });

    if (!delivery) {
      throw new NotFoundException('Delivery not found');
    }

    delivery.riderId = riderId;
    delivery.riderName = riderName;
    delivery.riderPhone = riderPhone;
    delivery.status = 'assigned';

    return await this.deliveryRepository.save(delivery);
  }

  async getDeliveriesByStatus(status: string, limit = 20, offset = 0) {
    const [deliveries, total] = await this.deliveryRepository.findAndCount({
      where: { status },
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return {
      data: deliveries,
      total,
      limit,
      offset,
    };
  }

  async getRiderDeliveries(riderId: string) {
    return await this.deliveryRepository.find({
      where: { riderId },
      order: { createdAt: 'DESC' },
    });
  }
}
