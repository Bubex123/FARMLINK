import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dispute } from '@/database/entities/dispute.entity';

@Injectable()
export class DisputesService {
  constructor(
    @InjectRepository(Dispute)
    private disputeRepository: Repository<Dispute>,
  ) {}

  async createDispute(orderId: string, reporterId: string, createData: any) {
    const existingDispute = await this.disputeRepository.findOne({
      where: { orderId },
    });

    if (existingDispute && existingDispute.status !== 'closed') {
      throw new BadRequestException('A dispute already exists for this order');
    }

    const dispute = this.disputeRepository.create({
      orderId,
      reporterId,
      ...createData,
      status: 'open',
    });

    return await this.disputeRepository.save(dispute);
  }

  async getDispute(disputeId: string) {
    const dispute = await this.disputeRepository.findOne({
      where: { id: disputeId },
      relations: ['order', 'reporter'],
    });

    if (!dispute) {
      throw new NotFoundException('Dispute not found');
    }

    return dispute;
  }

  async getOrderDispute(orderId: string) {
    const dispute = await this.disputeRepository.findOne({
      where: { orderId },
    });

    return dispute;
  }

  async updateDisputeStatus(disputeId: string, status: string) {
    const dispute = await this.disputeRepository.findOne({
      where: { id: disputeId },
    });

    if (!dispute) {
      throw new NotFoundException('Dispute not found');
    }

    dispute.status = status;
    return await this.disputeRepository.save(dispute);
  }

  async resolveDispute(disputeId: string, resolution: string, adminNotes: string, refundAmount?: number) {
    const dispute = await this.disputeRepository.findOne({
      where: { id: disputeId },
    });

    if (!dispute) {
      throw new NotFoundException('Dispute not found');
    }

    dispute.resolution = resolution;
    dispute.adminNotes = adminNotes;
    dispute.status = 'resolved';

    if (refundAmount) {
      dispute.refundAmount = refundAmount;
    }

    return await this.disputeRepository.save(dispute);
  }

  async getAllDisputes(limit = 20, offset = 0, filters: any = {}) {
    const query = this.disputeRepository.createQueryBuilder('dispute');

    if (filters.status) {
      query.where('dispute.status = :status', { status: filters.status });
    }

    if (filters.resolution) {
      query.andWhere('dispute.resolution = :resolution', { resolution: filters.resolution });
    }

    const [disputes, total] = await query
      .orderBy('dispute.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return {
      data: disputes,
      total,
      limit,
      offset,
    };
  }
}
