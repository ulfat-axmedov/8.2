import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('health')
@Controller()
export class AppController {
    constructor(private readonly appService: AppService) { }

    @Get()
    @ApiOperation({ summary: 'Xush kelibsiz xabari', description: 'API ga xush kelibsiz xabari' })
    @ApiResponse({ status: 200, description: 'Xush kelibsiz xabari qaytarildi' })
    getHello(): string {
        return this.appService.getHello();
    }

    @Get('health')
    @ApiOperation({ summary: 'Tizim holati', description: 'API tizimining holatini tekshirish' })
    @ApiResponse({ status: 200, description: 'Tizim normal ishlayapti' })
    getHealth(): object {
        return {
            status: 'OK',
            message: 'O\'quv markazi API ishlamoqda',
            timestamp: new Date().toISOString(),
        };
    }
}
