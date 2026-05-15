import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seller } from '@/database/entities/seller.entity';

@Injectable()
export class SellersService {
  constructor(
    @InjectRepository(Seller)
    private sellerRepository: Repository<Seller>,
  ) {}

  async createSellerProfile(userId: string, createData: any) {
    const existingSeller = await this.sellerRepository.findOne({
      where: { userId },
    });

    if (existingSeller) {
      throw new BadRequestException('Seller profile already exists for this user');
    }

    const seller = this.sellerRepository.create({
      userId,
      ...createData,
    });

    return await this.sellerRepository.save(seller);
  }

  async getSellerProfile(sellerId: string) {
    const seller = await this.sellerRepository.findOne({
      where: { id: sellerId },
      relations: ['products'],
    });

    if (!seller) {
      throw new NotFoundException('Seller not found');
    }

    return seller;
  }

  async getSellerByUserId(userId: string) {
    const seller = await this.sellerRepository.findOne({
      where: { userId },
      relations: ['products'],
    });

    return seller;
  }

  async updateSellerProfile(sellerId: string, updateData: any) {
    const seller = await this.sellerRepository.findOne({
      where: { id: sellerId },
    });

    if (!seller) {
      throw new NotFoundException('Seller not found');
    }

    Object.assign(seller, updateData);
    return await this.sellerRepository.save(seller);
  }

  async getAllSellers(limit = 10, offset = 0, filters: any = {}) {
    const query = this.sellerRepository.createQueryBuilder('seller');

    if (filters.verificationStatus) {
      query.where('seller.verificationStatus = :status', {
        status: filters.verificationStatus,
      });
    }

    if (filters.city) {
      query.andWhere('seller.city ILIKE :city', { city: `%${filters.city}%` });
    }

    const [sellers, total] = await query
      .orderBy('seller.rating', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return {
      data: sellers,
      total,
      limit,
      offset,
    };
  }

  async getVerifiedSellers() {
    return await this.sellerRepository.find({
      where: { verificationStatus: 'verified', isActive: true },
      order: { rating: 'DESC' },
    });
  }
}
