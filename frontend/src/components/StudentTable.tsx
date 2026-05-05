import React from 'react';
import { Student } from '../types';

interface Props {
    students?: Student[];
}

const StudentTable: React.FC<Props> = ({ students = [] }) => {
    return (
        <div className="student-table">
            <h2>Student Records</h2>
            {students.length === 0 ? (
                <p>No students found.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Grade</th>
                            <th>Scores</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(student => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.age}</td>
                                <td>{student.grade || 'N/A'}</td>
                                <td>{student.scores ? student.scores.join(', ') : 'N/A'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default StudentTable;