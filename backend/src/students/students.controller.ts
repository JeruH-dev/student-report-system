import { Request, Response } from 'express';
import { StudentsService } from './students.service';

export class StudentsController {
    private studentsService: StudentsService;

    constructor() {
        this.studentsService = new StudentsService();
    }

    public async addStudent(req: Request, res: Response): Promise<void> {
        try {
            const studentData = req.body;
            const newStudent = await this.studentsService.addStudent(studentData);
            res.status(201).json(newStudent);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async editStudent(req: Request, res: Response): Promise<void> {
        try {
            const studentId = req.params.id;
            const updatedData = req.body;
            const updatedStudent = await this.studentsService.editStudent(studentId, updatedData);
            res.status(200).json(updatedStudent);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async deleteStudent(req: Request, res: Response): Promise<void> {
        try {
            const studentId = req.params.id;
            await this.studentsService.deleteStudent(studentId);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async getStudent(req: Request, res: Response): Promise<void> {
        try {
            const studentId = req.params.id;
            const student = await this.studentsService.getStudent(studentId);
            res.status(200).json(student);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async getAllStudents(req: Request, res: Response): Promise<void> {
        try {
            const students = await this.studentsService.getAllStudents();
            res.status(200).json(students);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}