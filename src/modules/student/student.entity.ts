import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Course } from '../course/course.entity';

@Entity('students')
export class Student {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    first_name: string;

    @Column({ length: 100 })
    last_name: string;

    @Column({ unique: true })
    email: string;

    @Column({ length: 20, nullable: true })
    phone: string;

    @Column({ type: 'date', nullable: true })
    birth_date: Date;

    @Column('text', { nullable: true })
    address: string;

    @Column({ default: true })
    is_active: boolean;

    @Column()
    course_id: number;

    @ManyToOne(() => Course, course => course.students)
    @JoinColumn({ name: 'course_id' })
    course: Course;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
