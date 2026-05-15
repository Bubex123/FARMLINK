import { Controller, Get, Post, Put, Body, Param, UseGuards, Req, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createPayment(@Body() createData: any) {
    return this.paymentsService.createPayment(createData.orderId, createData);
  }

  @Get(':id')
  getPayment(@Param('id') paymentId: string) {
    return this.paymentsService.getPayment(paymentId);
  }

  @Get('order/:orderId')
  getOrderPayment(@Param('orderId') orderId: string) {
    return this.paymentsService.getOrderPayment(orderId);
  }

  @Put(':id/release-escrow')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  releaseEscrow(@Param('id') paymentId: string) {
    return this.paymentsService.releaseEscrow(paymentId);
  }

  @Put(':id/refund')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  refundPayment(@Param('id') paymentId: string, @Body() body: any) {
    return this.paymentsService.refundPayment(paymentId, body.refundAmount);
  }
}
