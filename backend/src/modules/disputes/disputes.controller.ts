import { Controller, Get, Post, Put, Body, Param, UseGuards, Req, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { DisputesService } from './disputes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Disputes')
@Controller('disputes')
export class DisputesController {
  constructor(private disputesService: DisputesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createDispute(@Req() req, @Body() createData: any) {
    return this.disputesService.createDispute(createData.orderId, req.user.userId, createData);
  }

  @Get()
  getAllDisputes(@Query('limit') limit = 20, @Query('offset') offset = 0, @Query('status') status?: string) {
    const filters = status ? { status } : {};
    return this.disputesService.getAllDisputes(limit, offset, filters);
  }

  @Get(':id')
  getDispute(@Param('id') disputeId: string) {
    return this.disputesService.getDispute(disputeId);
  }

  @Get('order/:orderId')
  getOrderDispute(@Param('orderId') orderId: string) {
    return this.disputesService.getOrderDispute(orderId);
  }

  @Put(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateDisputeStatus(@Param('id') disputeId: string, @Body() body: any) {
    return this.disputesService.updateDisputeStatus(disputeId, body.status);
  }

  @Put(':id/resolve')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  resolveDispute(@Param('id') disputeId: string, @Body() body: any) {
    return this.disputesService.resolveDispute(disputeId, body.resolution, body.adminNotes, body.refundAmount);
  }
}
