import { Injectable } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { Score } from './scores.model';

@Injectable()
export class ScoresService {
  constructor(private prisma: PrismaService) {}

  async createScore(data: Score): Promise<Score> {
    return this.prisma.score.create({
      data,
    });
  }

  async getScoresByStudentId(studentId: number): Promise<Score[]> {
    return this.prisma.score.findMany({
      where: { studentId },
    });
  }

  async updateScore(id: number, data: Partial<Score>): Promise<Score> {
    return this.prisma.score.update({
      where: { id },
      data,
    });
  }

  async deleteScore(id: number): Promise<Score> {
    return this.prisma.score.delete({
      where: { id },
    });
  }

  async calculateTotalAndAverage(studentId: number): Promise<{ total: number; average: number }> {
    const scores = await this.getScoresByStudentId(studentId);
    const total = scores.reduce((sum, score) => sum + score.value, 0);
    const average = scores.length ? total / scores.length : 0;

    return { total, average };
  }
}