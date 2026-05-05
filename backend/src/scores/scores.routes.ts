import { Router } from 'express';
import { ScoresController } from './scores.controller';

const router = Router();
const scoresController = new ScoresController();

router.post('/scores', scoresController.addScore);
router.get('/scores/:studentId', scoresController.getScores);
router.put('/scores/:scoreId', scoresController.updateScore);
router.delete('/scores/:scoreId', scoresController.deleteScore);

export default router;