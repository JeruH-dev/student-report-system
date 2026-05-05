import React from 'react';

interface PdfPreviewProps {
    reportData?: {
        studentName?: string;
        scores?: Record<string, number>;
        totalScore?: number;
        averageScore?: number;
        [key: string]: any;
    };
    studentName?: string;
    scores?: Record<string, number>;
    totalScore?: number;
    averageScore?: number;
}

const PdfPreview: React.FC<PdfPreviewProps> = ({ 
    reportData, 
    studentName: propStudentName, 
    scores: propScores, 
    totalScore: propTotalScore, 
    averageScore: propAverageScore 
}) => {
    // Handle both prop formats
    const data = reportData || {};
    const studentName = data.studentName || propStudentName;
    const scores = data.scores || propScores || {};
    const totalScore = data.totalScore || propTotalScore || 0;
    const averageScore = data.averageScore || propAverageScore || 0;

    if (!studentName && Object.keys(scores).length === 0) {
        return <div className="pdf-preview"><p>No report data available</p></div>;
    }

    return (
        <div className="pdf-preview">
            <h1>End-of-Term Report</h1>
            <h2>{studentName || 'Student Report'}</h2>
            {Object.keys(scores).length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(scores).map(([subject, score]) => (
                            <tr key={subject}>
                                <td>{subject}</td>
                                <td>{score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No score data available</p>
            )}
            <div className="summary">
                {totalScore > 0 && <p>Total Score: {totalScore}</p>}
                {averageScore > 0 && <p>Average Score: {averageScore.toFixed(2)}</p>}
            </div>
        </div>
    );
};

export default PdfPreview;