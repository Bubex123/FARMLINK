import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'FarmLink API',
    };
  }

  getVersion() {
    return {
      version: '1.0.0',
      name: 'FarmLink',
      description: 'Egg & Poultry Marketplace Platform',
    };
  }
}
