import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
    getHello(): string {
        return 'Oquv markazi API xizmatiga xush kelibsiz!';
    }
}
