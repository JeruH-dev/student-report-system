import React, { useState, useEffect } from 'react';
import { generateReport } from '../services/api';
import PdfPreview from '../components/PdfPreview';

const ReportGenerator: React.FC = () => {
    const [studentId, setStudentId] = useState('');
    const [reportData, setReportData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerateReport = async () => {
        if (!studentId.trim()) {
            setError('Please enter a student ID');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const report = await generateReport(studentId);
            setReportData(report);
        } catch (err: any) {
            setError(`Error generating report: ${err.message || 'Unknown error'}`);
            console.error('Error generating report:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-generator">
            <h1>Report Generator</h1>
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Enter Student ID"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleGenerateReport()}
                />
                <button onClick={handleGenerateReport} disabled={loading}>
                    {loading ? 'Generating...' : 'Generate Report'}
                </button>
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {reportData && <PdfPreview reportData={reportData} />}
        </div>
    );
};

export default ReportGenerator;