import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { StudentService } from './student.service';
import { CreateStudentDto } from './create-student.dto';
import { UpdateStudentDto } from './update-student.dto';

@ApiTags('students')
@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }

    @Post()
    @ApiOperation({ summary: 'Talabani ro\'yxatga olish', description: 'Yangi talabani kursga ro\'yxatga olish' })
    @ApiBody({ type: CreateStudentDto })
    @ApiResponse({ status: 201, description: 'Talaba muvaffaqiyatli ro\'yxatga olindi' })
    @ApiResponse({ status: 400, description: 'Noto\'g\'ri ma\'lumotlar' })
    async create(@Body(ValidationPipe) createStudentDto: CreateStudentDto) {
        const student = await this.studentService.create(createStudentDto);
        return {
            success: true,
            message: 'Talaba muvaffaqiyatli ro\'yxatga olindi',
            data: student,
        };
    }

    @Get()
    @ApiOperation({ summary: 'Talabalar ro\'yxati', description: 'Barcha talabalar ro\'yxati yoki qidiruv natijalari' })
    @ApiQuery({ name: 'search', required: false, description: 'Talaba ismi bo\'yicha qidirish' })
    @ApiResponse({ status: 200, description: 'Talabalar ro\'yxati muvaffaqiyatli qaytarildi' })
    async findAll(@Query('search') search?: string) {
        let students;

        if (search) {
            students = await this.studentService.searchByName(search);
        } else {
            students = await this.studentService.findAll();
        }

        return {
            success: true,
            message: search ? 'Qidiruv natijalari' : 'Talabalar ro\'yxati',
            data: students,
        };
    }

    @Get('by-course/:courseId')
    async findByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
        const students = await this.studentService.findByCourse(courseId);
        return {
            success: true,
            message: 'Kurs talabalar ro\'yxati',
            data: students,
        };
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        const student = await this.studentService.findOne(id);
        return {
            success: true,
            message: 'Talaba ma\'lumotlari',
            data: student,
        };
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(ValidationPipe) updateStudentDto: UpdateStudentDto,
    ) {
        const student = await this.studentService.update(id, updateStudentDto);
        return {
            success: true,
            message: 'Talaba ma\'lumotlari muvaffaqiyatli yangilandi',
            data: student,
        };
    }

    @Delete(':id')
    async remove(@Param('id', ParseIntPipe) id: number) {
        await this.studentService.remove(id);
        return {
            success: true,
            message: 'Talaba muvaffaqiyatli o\'chirildi',
        };
    }
}
