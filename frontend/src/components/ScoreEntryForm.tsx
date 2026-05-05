import React, { useState } from 'react';

interface ScoreData {
    studentId: string;
    subject: string;
    score: number;
}

interface ScoreEntryFormProps {
    studentId: string;
    onSubmit: (data: ScoreData) => void;
}

const ScoreEntryForm: React.FC<ScoreEntryFormProps> = ({ studentId, onSubmit }) => {
    const [subject, setSubject] = useState('');
    const [score, setScore] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!subject || !score) {
            setError('Please fill in all fields');
            return;
        }
        onSubmit({ studentId, subject, score: parseFloat(score) });
        setSubject('');
        setScore('');
        setError('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Enter Scores for Student ID: {studentId}</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                <label>
                    Subject:
                    <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Score:
                    <input
                        type="number"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                    />
                </label>
            </div>
            <button type="submit">Submit Score</button>
        </form>
    );
};

export default ScoreEntryForm;