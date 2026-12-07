import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { Public } from './core/auth/metadata.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/check-health')
  @Public()
  checkHealth() {
    return {
      status: 'Server is running',
    };
  }

  @Get('/check-protected')
  checkProtected() {
    return {
      status: 'Endpoint is protected',
    };
  }
}
