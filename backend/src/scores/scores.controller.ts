import { Request, Response } from 'express';
import { ScoresService } from './scores.service';

export class ScoresController {
    private scoresService: ScoresService;

    constructor() {
        this.scoresService = new ScoresService();
    }

    public async addScore(req: Request, res: Response): Promise<void> {
        try {
            const scoreData = req.body;
            const newScore = await this.scoresService.addScore(scoreData);
            res.status(201).json(newScore);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async getScores(req: Request, res: Response): Promise<void> {
        try {
            const studentId = req.params.studentId;
            const scores = await this.scoresService.getScoresByStudentId(studentId);
            res.status(200).json(scores);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async updateScore(req: Request, res: Response): Promise<void> {
        try {
            const scoreId = req.params.scoreId;
            const updatedData = req.body;
            const updatedScore = await this.scoresService.updateScore(scoreId, updatedData);
            res.status(200).json(updatedScore);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    public async deleteScore(req: Request, res: Response): Promise<void> {
        try {
            const scoreId = req.params.scoreId;
            await this.scoresService.deleteScore(scoreId);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}