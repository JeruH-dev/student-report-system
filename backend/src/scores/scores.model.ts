export interface Score {
    id: string;
    studentId: string;
    subject: string;
    score: number;
    term: string;
    createdAt: Date;
    updatedAt: Date;
}