import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createProduct(@Req() req, @Body() createData: any) {
    // Assuming seller creates their own products
    return this.productsService.createProduct(req.user.userId, createData);
  }

  @Get('featured')
  getFeaturedProducts(@Query('limit') limit = 10) {
    return this.productsService.getFeaturedProducts(limit);
  }

  @Get('search')
  searchProducts(
    @Query('q') searchTerm: string,
    @Query('limit') limit = 20,
    @Query('offset') offset = 0,
  ) {
    return this.productsService.searchProducts(searchTerm, limit, offset);
  }

  @Get('category/:category')
  getProductsByCategory(
    @Param('category') category: string,
    @Query('limit') limit = 20,
    @Query('offset') offset = 0,
  ) {
    return this.productsService.getProductsByCategory(category, limit, offset);
  }

  @Get(':id')
  getProduct(@Param('id') productId: string) {
    return this.productsService.getProduct(productId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateProduct(@Param('id') productId: string, @Body() updateData: any) {
    return this.productsService.updateProduct(productId, updateData);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  deleteProduct(@Param('id') productId: string) {
    return this.productsService.deleteProduct(productId);
  }
}
