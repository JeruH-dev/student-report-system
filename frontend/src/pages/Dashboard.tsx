import React, { useEffect, useState } from 'react';
import StudentTable from '../components/StudentTable';
import { Student } from '../types';
import { fetchStudents } from '../services/api';

const Dashboard: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        const loadStudents = async () => {
            setLoading(true);
            setError('');
            try {
                const data = await fetchStudents();
                setStudents(data);
            } catch (err: any) {
                setError(err?.message || 'Failed to load students');
            } finally {
                setLoading(false);
            }
        };

        loadStudents();
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            {loading && <p>Loading students...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!loading && !error && <StudentTable students={students} />}
        </div>
    );
};

export default Dashboard;