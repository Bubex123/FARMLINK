import { Controller, Get, Post, Put, Body, Param, UseGuards, Req, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createOrder(@Req() req, @Body() createData: any) {
    return this.ordersService.createOrder(req.user.userId, createData);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getMyOrders(@Req() req, @Query('limit') limit = 20, @Query('offset') offset = 0) {
    return this.ordersService.getBuyerOrders(req.user.userId, limit, offset);
  }

  @Get(':id')
  getOrder(@Param('id') orderId: string) {
    return this.ordersService.getOrder(orderId);
  }

  @Put(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateOrderStatus(@Param('id') orderId: string, @Body() updateData: any) {
    return this.ordersService.updateOrderStatus(orderId, updateData.status);
  }

  @Put(':id/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  cancelOrder(@Param('id') orderId: string) {
    return this.ordersService.cancelOrder(orderId);
  }
}
