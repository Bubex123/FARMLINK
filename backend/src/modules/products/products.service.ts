import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '@/database/entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async createProduct(sellerId: string, createData: any) {
    const product = this.productRepository.create({
      sellerId,
      ...createData,
    });

    return await this.productRepository.save(product);
  }

  async getProduct(productId: string) {
    const product = await this.productRepository.findOne({
      where: { id: productId },
      relations: ['seller'],
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async getProductsByCategory(category: string, limit = 20, offset = 0) {
    const [products, total] = await this.productRepository.findAndCount({
      where: { category, isActive: true },
      relations: ['seller'],
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return {
      data: products,
      total,
      limit,
      offset,
    };
  }

  async searchProducts(searchTerm: string, limit = 20, offset = 0) {
    const [products, total] = await this.productRepository
      .createQueryBuilder('product')
      .where('product.name ILIKE :search OR product.description ILIKE :search', {
        search: `%${searchTerm}%`,
      })
      .andWhere('product.isActive = :active', { active: true })
      .leftJoinAndSelect('product.seller', 'seller')
      .orderBy('product.rating', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return {
      data: products,
      total,
      limit,
      offset,
    };
  }

  async getSellerProducts(sellerId: string) {
    return await this.productRepository.find({
      where: { sellerId },
      order: { createdAt: 'DESC' },
    });
  }

  async updateProduct(productId: string, updateData: any) {
    const product = await this.productRepository.findOne({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    Object.assign(product, updateData);
    return await this.productRepository.save(product);
  }

  async deleteProduct(productId: string) {
    const product = await this.productRepository.findOne({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return await this.productRepository.remove(product);
  }

  async getFeaturedProducts(limit = 10) {
    return await this.productRepository.find({
      where: { isActive: true },
      relations: ['seller'],
      order: { rating: 'DESC', createdAt: 'DESC' },
      take: limit,
    });
  }
}
