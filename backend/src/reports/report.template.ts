export const reportTemplate = (student: { name: string; id: string; scores: { subject: string; score: number }[] }) => {
    const totalScore = student.scores.reduce((acc, curr) => acc + curr.score, 0);
    const averageScore = totalScore / student.scores.length;

    return `
        <html>
            <head>
                <title>Report Card</title>
                <style>
                    body { font-family: Arial, sans-serif; }
                    .header { text-align: center; }
                    .scores { width: 100%; border-collapse: collapse; }
                    .scores th, .scores td { border: 1px solid #000; padding: 8px; }
                    .footer { margin-top: 20px; text-align: center; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>End of Term Report</h1>
                    <h2>${student.name} (ID: ${student.id})</h2>
                </div>
                <table class="scores">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${student.scores.map(score => `
                            <tr>
                                <td>${score.subject}</td>
                                <td>${score.score}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <div class="footer">
                    <p>Total Score: ${totalScore}</p>
                    <p>Average Score: ${averageScore.toFixed(2)}</p>
                </div>
            </body>
        </html>
    `;
};