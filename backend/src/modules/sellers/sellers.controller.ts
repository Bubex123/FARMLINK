import { Controller, Get, Post, Put, Body, Param, UseGuards, Req, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SellersService } from './sellers.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Sellers')
@Controller('sellers')
export class SellersController {
  constructor(private sellersService: SellersService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createSellerProfile(@Req() req, @Body() createData: any) {
    return this.sellersService.createSellerProfile(req.user.userId, createData);
  }

  @Get()
  getAllSellers(@Query('limit') limit = 10, @Query('offset') offset = 0) {
    return this.sellersService.getAllSellers(limit, offset);
  }

  @Get('verified')
  getVerifiedSellers() {
    return this.sellersService.getVerifiedSellers();
  }

  @Get(':id')
  getSellerProfile(@Param('id') sellerId: string) {
    return this.sellersService.getSellerProfile(sellerId);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateSellerProfile(@Param('id') sellerId: string, @Body() updateData: any) {
    return this.sellersService.updateSellerProfile(sellerId, updateData);
  }
}
