import { IsString, IsNotEmpty, IsNumber, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseDto {
    @ApiProperty({
        example: 'JavaScript Asoslari',
        description: 'Kurs nomi',
        maxLength: 200
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({
        example: 'JavaScript dasturlash tilining asoslari va amaliy mashg\'ulotlar',
        description: 'Kurs tavsifi',
        required: false
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({
        example: 500000,
        description: 'Kurs narxi (so\'mda)',
        minimum: 0
    })
    @IsNumber()
    @IsNotEmpty()
    price: number;

    @ApiProperty({
        example: 40,
        description: 'Kurs davomiyligi (soatlarda)',
        minimum: 0,
        required: false
    })
    @IsNumber()
    @IsOptional()
    duration_hours?: number;

    @ApiProperty({
        example: 'Ahmad Karimov',
        description: 'O\'qituvchi ismi',
        maxLength: 100,
        required: false
    })
    @IsString()
    @IsOptional()
    instructor?: string;

    @ApiProperty({
        example: true,
        description: 'Kurs faol yoki faol emasligi',
        default: true,
        required: false
    })
    @IsBoolean()
    @IsOptional()
    is_active?: boolean;
}
