import { Request, Response } from 'express';
import { ReportsService } from './reports.service';

export class ReportsController {
    private reportsService: ReportsService;

    constructor() {
        this.reportsService = new ReportsService();
    }

    public async generateReport(req: Request, res: Response): Promise<void> {
        try {
            const { studentId } = req.params;
            const report = await this.reportsService.createReport(studentId);
            res.status(200).send(report);
        } catch (error) {
            res.status(500).send({ message: 'Error generating report', error });
        }
    }

    public async downloadReport(req: Request, res: Response): Promise<void> {
        try {
            const { studentId } = req.params;
            const pdfBuffer = await this.reportsService.generatePDF(studentId);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename=report-${studentId}.pdf`,
                'Content-Length': pdfBuffer.length,
            });
            res.send(pdfBuffer);
        } catch (error) {
            res.status(500).send({ message: 'Error downloading report', error });
        }
    }
}