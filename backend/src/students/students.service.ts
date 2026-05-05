import { Injectable } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { Student } from './students.model';

@Injectable()
export class StudentsService {
    constructor(private prisma: PrismaService) {}

    async createStudent(data: Student): Promise<Student> {
        return this.prisma.student.create({
            data,
        });
    }

    async getAllStudents(): Promise<Student[]> {
        return this.prisma.student.findMany();
    }

    async getStudentById(id: number): Promise<Student | null> {
        return this.prisma.student.findUnique({
            where: { id },
        });
    }

    async updateStudent(id: number, data: Partial<Student>): Promise<Student> {
        return this.prisma.student.update({
            where: { id },
            data,
        });
    }

    async deleteStudent(id: number): Promise<Student> {
        return this.prisma.student.delete({
            where: { id },
        });
    }
}