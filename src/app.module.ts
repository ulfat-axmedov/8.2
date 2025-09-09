import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Course } from './modules/course/course.entity';
import { Student } from './modules/student/student.entity';
import { CourseModule } from './modules/course/course.module';
import { StudentModule } from './modules/student/student.module';

@Module({
  imports: [
    // Muhit o'zgaruvchilar
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Ma'lumotlar bazasi ulanishi
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT || '3306'),
      username: process.env.DATABASE_USERNAME || 'developer',
      password: process.env.DATABASE_PASSWORD || 'dev123',
      database: process.env.DATABASE_NAME || 'learning_center',
      entities: [Course, Student],
      synchronize: true, // Faqat development uchun
      logging: process.env.NODE_ENV === 'development',
    }),

    // Redis kesh
    CacheModule.register({
      isGlobal: true,
      store: redisStore,
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      ttl: 600, // 10 daqiqa default TTL
    }),

    // Feature modulelar
    CourseModule,
    StudentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
