import { Router } from 'express';
import { StudentsController } from './students.controller';

const router = Router();
const studentsController = new StudentsController();

router.post('/', studentsController.createStudent);
router.get('/', studentsController.getAllStudents);
router.get('/:id', studentsController.getStudentById);
router.put('/:id', studentsController.updateStudent);
router.delete('/:id', studentsController.deleteStudent);

export default router;