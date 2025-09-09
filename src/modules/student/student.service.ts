import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Student } from './student.entity';
import { CreateStudentDto } from './create-student.dto';
import { UpdateStudentDto } from './update-student.dto';

@Injectable()
export class StudentService {
    constructor(
        @InjectRepository(Student)
        private studentRepository: Repository<Student>,
        @Inject(CACHE_MANAGER)
        private cacheManager: Cache,
    ) { }

    async create(createStudentDto: CreateStudentDto): Promise<Student> {
        const student = this.studentRepository.create(createStudentDto);
        const savedStudent = await this.studentRepository.save(student);

        // Keshni yangilash
        await this.cacheManager.del('students:all');
        await this.cacheManager.del(`course:${createStudentDto.course_id}:students`);

        return savedStudent;
    }

    async findAll(): Promise<Student[]> {
        const cacheKey = 'students:all';

        // Avval keshdan tekshirish
        const cachedStudents = await this.cacheManager.get<Student[]>(cacheKey);
        if (cachedStudents) {
            return cachedStudents;
        }

        // Ma'lumotlar bazasidan olish
        const students = await this.studentRepository.find({
            relations: ['course'],
            where: { is_active: true },
        });

        // Keshga saqlash (10 daqiqa)
        await this.cacheManager.set(cacheKey, students, 600000);

        return students;
    }

    async findOne(id: number): Promise<Student> {
        const cacheKey = `student:${id}`;

        // Avval keshdan tekshirish
        const cachedStudent = await this.cacheManager.get<Student>(cacheKey);
        if (cachedStudent) {
            return cachedStudent;
        }

        const student = await this.studentRepository.findOne({
            where: { id },
            relations: ['course'],
        });

        if (!student) {
            throw new NotFoundException(`ID ${id} bo'yicha talaba topilmadi`);
        }

        // Keshga saqlash (5 daqiqa)
        await this.cacheManager.set(cacheKey, student, 300000);

        return student;
    }

    async findByCourse(courseId: number): Promise<Student[]> {
        const cacheKey = `course:${courseId}:students`;

        // Avval keshdan tekshirish
        const cachedStudents = await this.cacheManager.get<Student[]>(cacheKey);
        if (cachedStudents) {
            return cachedStudents;
        }

        const students = await this.studentRepository.find({
            where: { course_id: courseId, is_active: true },
            relations: ['course'],
        });

        // Keshga saqlash (5 daqiqa)
        await this.cacheManager.set(cacheKey, students, 300000);

        return students;
    }

    async update(id: number, updateStudentDto: UpdateStudentDto): Promise<Student> {
        const student = await this.findOne(id);
        const oldCourseId = student.course_id;

        Object.assign(student, updateStudentDto);
        const updatedStudent = await this.studentRepository.save(student);

        // Keshni tozalash
        await this.cacheManager.del(`student:${id}`);
        await this.cacheManager.del('students:all');
        await this.cacheManager.del(`course:${oldCourseId}:students`);
        if (updateStudentDto.course_id && updateStudentDto.course_id !== oldCourseId) {
            await this.cacheManager.del(`course:${updateStudentDto.course_id}:students`);
        }

        return updatedStudent;
    }

    async remove(id: number): Promise<void> {
        const student = await this.findOne(id);

        // Soft delete - faqat is_active ni false qilish
        student.is_active = false;
        await this.studentRepository.save(student);

        // Keshni tozalash
        await this.cacheManager.del(`student:${id}`);
        await this.cacheManager.del('students:all');
        await this.cacheManager.del(`course:${student.course_id}:students`);
    }

    async searchByName(name: string): Promise<Student[]> {
        const cacheKey = `students:search:${name.toLowerCase()}`;

        const cachedStudents = await this.cacheManager.get<Student[]>(cacheKey);
        if (cachedStudents) {
            return cachedStudents;
        }

        const students = await this.studentRepository
            .createQueryBuilder('student')
            .leftJoinAndSelect('student.course', 'course')
            .where('student.is_active = true')
            .andWhere('(LOWER(student.first_name) LIKE :name OR LOWER(student.last_name) LIKE :name)',
                { name: `%${name.toLowerCase()}%` })
            .getMany();

        // Keshga saqlash (3 daqiqa)
        await this.cacheManager.set(cacheKey, students, 180000);

        return students;
    }
}
