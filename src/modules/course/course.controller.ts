import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpStatus, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { CourseService } from './course.service';
import { CreateCourseDto } from './create-course.dto';
import { UpdateCourseDto } from './update-course.dto';

@ApiTags('courses')
@Controller('courses')
export class CourseController {
    constructor(private readonly courseService: CourseService) { }

    @Post()
    @ApiOperation({ summary: 'Yangi kurs yaratish', description: 'Yangi kurs yaratish uchun barcha kerakli ma\'lumotlarni kiriting' })
    @ApiBody({ type: CreateCourseDto })
    @ApiResponse({ status: 201, description: 'Kurs muvaffaqiyatli yaratildi' })
    @ApiResponse({ status: 400, description: 'Noto\'g\'ri ma\'lumotlar' })
    async create(@Body(ValidationPipe) createCourseDto: CreateCourseDto) {
        const course = await this.courseService.create(createCourseDto);
        return {
            success: true,
            message: 'Kurs muvaffaqiyatli yaratildi',
            data: course,
        };
    }

    @Get()
    @ApiOperation({ summary: 'Barcha kurslar ro\'yxati', description: 'Barcha faol kurslar ro\'yxatini olish' })
    @ApiResponse({ status: 200, description: 'Kurslar ro\'yxati muvaffaqiyatli qaytarildi' })
    async findAll() {
        const courses = await this.courseService.findAll();
        return {
            success: true,
            message: 'Kurslar ro\'yxati',
            data: courses,
        };
    }

    @Get(':id')
    @ApiOperation({ summary: 'Kurs ma\'lumotlari', description: 'ID bo\'yicha bitta kurs ma\'lumotlarini olish' })
    @ApiParam({ name: 'id', description: 'Kurs ID si', type: 'number' })
    @ApiResponse({ status: 200, description: 'Kurs ma\'lumotlari muvaffaqiyatli qaytarildi' })
    @ApiResponse({ status: 404, description: 'Kurs topilmadi' })
    async findOne(@Param('id', ParseIntPipe) id: number) {
        const course = await this.courseService.findOne(id);
        return {
            success: true,
            message: 'Kurs ma\'lumotlari',
            data: course,
        };
    }

    @Get(':id/students-count')
    @ApiOperation({ summary: 'Kurs talabalar soni', description: 'Kursga ro\'yxatdan o\'tgan talabalar sonini olish' })
    @ApiParam({ name: 'id', description: 'Kurs ID si', type: 'number' })
    @ApiResponse({ status: 200, description: 'Talabalar soni muvaffaqiyatli qaytarildi' })
    @ApiResponse({ status: 404, description: 'Kurs topilmadi' })
    async getStudentCount(@Param('id', ParseIntPipe) id: number) {
        const count = await this.courseService.getStudentCount(id);
        return {
            success: true,
            message: 'Kurs talabalar soni',
            data: { course_id: id, student_count: count },
        };
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Kursni yangilash', description: 'Mavjud kurs ma\'lumotlarini yangilash' })
    @ApiParam({ name: 'id', description: 'Kurs ID si', type: 'number' })
    @ApiBody({ type: UpdateCourseDto })
    @ApiResponse({ status: 200, description: 'Kurs muvaffaqiyatli yangilandi' })
    @ApiResponse({ status: 404, description: 'Kurs topilmadi' })
    @ApiResponse({ status: 400, description: 'Noto\'g\'ri ma\'lumotlar' })
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(ValidationPipe) updateCourseDto: UpdateCourseDto,
    ) {
        const course = await this.courseService.update(id, updateCourseDto);
        return {
            success: true,
            message: 'Kurs muvaffaqiyatli yangilandi',
            data: course,
        };
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Kursni o\'chirish', description: 'Kursni tizimdan o\'chirish (soft delete)' })
    @ApiParam({ name: 'id', description: 'Kurs ID si', type: 'number' })
    @ApiResponse({ status: 200, description: 'Kurs muvaffaqiyatli o\'chirildi' })
    @ApiResponse({ status: 404, description: 'Kurs topilmadi' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        await this.courseService.remove(id);
        return {
            success: true,
            message: 'Kurs muvaffaqiyatli o\'chirildi',
        };
    }
}
