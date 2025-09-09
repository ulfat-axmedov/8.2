import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './course.entity';
import { Student } from '../student/student.entity';
import { CourseController } from './course.controller';
import { CourseService } from './course.service';

@Module({
    imports: [TypeOrmModule.forFeature([Course, Student])],
    controllers: [CourseController],
    providers: [CourseService],
    exports: [CourseService, TypeOrmModule],
})
export class CourseModule { }
