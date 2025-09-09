import { IsString, IsNotEmpty, IsEmail, IsOptional, IsNumber, IsDateString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStudentDto {
    @ApiProperty({
        example: 'Ali',
        description: 'Talabaning ismi',
        maxLength: 100
    })
    @IsString()
    @IsNotEmpty()
    first_name: string;

    @ApiProperty({
        example: 'Valiyev',
        description: 'Talabaning familiyasi',
        maxLength: 100
    })
    @IsString()
    @IsNotEmpty()
    last_name: string;

    @ApiProperty({
        example: 'ali.valiyev@example.com',
        description: 'Talabaning email manzili'
    })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({
        example: '+998901234567',
        description: 'Talabaning telefon raqami',
        maxLength: 20,
        required: false
    })
    @IsString()
    @IsOptional()
    phone?: string;

    @ApiProperty({
        example: '2000-01-15',
        description: 'Talabaning tug\'ilgan sanasi (YYYY-MM-DD)',
        required: false
    })
    @IsDateString()
    @IsOptional()
    birth_date?: string;

    @ApiProperty({
        example: 'Toshkent sh., Chilonzor tumani',
        description: 'Talabaning yashash manzili',
        required: false
    })
    @IsString()
    @IsOptional()
    address?: string;

    @ApiProperty({
        example: 1,
        description: 'Talaba ro\'yxatdan o\'tayotgan kurs ID si',
        minimum: 1
    })
    @IsNumber()
    @IsNotEmpty()
    course_id: number;

    @ApiProperty({
        example: true,
        description: 'Talaba faol yoki faol emasligi',
        default: true,
        required: false
    })
    @IsBoolean()
    @IsOptional()
    is_active?: boolean;
}
