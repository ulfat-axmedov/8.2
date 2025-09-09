import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Course } from './course.entity';
import { CreateCourseDto } from './create-course.dto';
import { UpdateCourseDto } from './update-course.dto';

@Injectable()
export class CourseService {
    constructor(
        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
        @Inject(CACHE_MANAGER)
        private cacheManager: Cache,
    ) { }

    async create(createCourseDto: CreateCourseDto): Promise<Course> {
        const course = this.courseRepository.create(createCourseDto);
        const savedCourse = await this.courseRepository.save(course);

        // Keshni yangilash
        await this.cacheManager.del('courses:all');

        return savedCourse;
    }

    async findAll(): Promise<Course[]> {
        const cacheKey = 'courses:all';

        // Avval keshdan tekshirish
        const cachedCourses = await this.cacheManager.get<Course[]>(cacheKey);
        if (cachedCourses) {
            return cachedCourses;
        }

        // Ma'lumotlar bazasidan olish
        const courses = await this.courseRepository.find({
            relations: ['students'],
            where: { is_active: true },
        });

        // Keshga saqlash (10 daqiqa)
        await this.cacheManager.set(cacheKey, courses, 600000);

        return courses;
    }

    async findOne(id: number): Promise<Course> {
        const cacheKey = `course:${id}`;

        // Avval keshdan tekshirish
        const cachedCourse = await this.cacheManager.get<Course>(cacheKey);
        if (cachedCourse) {
            return cachedCourse;
        }

        const course = await this.courseRepository.findOne({
            where: { id },
            relations: ['students'],
        });

        if (!course) {
            throw new NotFoundException(`ID ${id} bo'yicha kurs topilmadi`);
        }

        // Keshga saqlash (5 daqiqa)
        await this.cacheManager.set(cacheKey, course, 300000);

        return course;
    }

    async update(id: number, updateCourseDto: UpdateCourseDto): Promise<Course> {
        const course = await this.findOne(id);

        Object.assign(course, updateCourseDto);
        const updatedCourse = await this.courseRepository.save(course);

        // Keshni tozalash
        await this.cacheManager.del(`course:${id}`);
        await this.cacheManager.del('courses:all');

        return updatedCourse;
    }

    async remove(id: number): Promise<void> {
        const course = await this.findOne(id);

        // Soft delete - faqat is_active ni false qilish
        course.is_active = false;
        await this.courseRepository.save(course);

        // Keshni tozalash
        await this.cacheManager.del(`course:${id}`);
        await this.cacheManager.del('courses:all');
    }

    async getStudentCount(courseId: number): Promise<number> {
        const cacheKey = `course:${courseId}:student_count`;

        const cachedCount = await this.cacheManager.get<number>(cacheKey);
        if (cachedCount !== undefined) {
            return cachedCount;
        }

        const count = await this.courseRepository
            .createQueryBuilder('course')
            .leftJoin('course.students', 'student')
            .where('course.id = :courseId', { courseId })
            .andWhere('student.is_active = true')
            .getCount();

        // Keshga saqlash (2 daqiqa)
        await this.cacheManager.set(cacheKey, count, 120000);

        return count;
    }
}
