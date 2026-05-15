import { Controller, Get, Post, Put, Body, Param, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { DeliveriesService } from './deliveries.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Deliveries')
@Controller('deliveries')
export class DeliveriesController {
  constructor(private deliveriesService: DeliveriesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createDelivery(@Body() createData: any) {
    return this.deliveriesService.createDelivery(createData.orderId, createData);
  }

  @Get(':id')
  getDelivery(@Param('id') deliveryId: string) {
    return this.deliveriesService.getDelivery(deliveryId);
  }

  @Get('order/:orderId')
  getOrderDelivery(@Param('orderId') orderId: string) {
    return this.deliveriesService.getOrderDelivery(orderId);
  }

  @Put(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateDeliveryStatus(@Param('id') deliveryId: string, @Body() body: any) {
    return this.deliveriesService.updateDeliveryStatus(deliveryId, body.status);
  }

  @Put(':id/location')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateDeliveryLocation(@Param('id') deliveryId: string, @Body() body: any) {
    return this.deliveriesService.updateDeliveryLocation(deliveryId, body.latitude, body.longitude);
  }

  @Put(':id/assign-rider')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  assignRider(@Param('id') deliveryId: string, @Body() body: any) {
    return this.deliveriesService.assignRider(deliveryId, body.riderId, body.riderName, body.riderPhone);
  }
}
