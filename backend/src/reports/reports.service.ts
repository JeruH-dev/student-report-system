import { Injectable } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { ReportTemplate } from './report.template';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) {}

    async generateReport(studentId: number): Promise<any> {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId },
            include: { scores: true },
        });

        if (!student) {
            throw new Error('Student not found');
        }

        const reportData = this.createReportData(student);
        return this.createPDF(reportData);
    }

    private createReportData(student: any): any {
        // Logic to format student data and scores into report data
        return {
            name: student.name,
            scores: student.scores,
            average: this.calculateAverage(student.scores),
        };
    }

    private calculateAverage(scores: any[]): number {
        const total = scores.reduce((sum, score) => sum + score.value, 0);
        return total / scores.length;
    }

    private createPDF(reportData: any): any {
        // Logic to generate PDF from reportData using a library like pdfkit or similar
        const pdf = new ReportTemplate(reportData);
        return pdf.generate();
    }
}