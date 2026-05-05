import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Adjust the URL as needed

export const fetchStudents = async () => {
    const response = await axios.get(`${API_URL}/students`);
    return response.data;
};

export const createStudent = async (studentData: any) => {
    const response = await axios.post(`${API_URL}/students`, studentData);
    return response.data;
};

export const addStudent = async (studentData: any) => {
    const response = await axios.post(`${API_URL}/students`, studentData);
    return response.data;
};

export const updateStudent = async (studentId: string, studentData: any) => {
    const response = await axios.put(`${API_URL}/students/${studentId}`, studentData);
    return response.data;
};

export const deleteStudent = async (studentId: string) => {
    const response = await axios.delete(`${API_URL}/students/${studentId}`);
    return response.data;
};

export const fetchScores = async (studentId: string) => {
    const response = await axios.get(`${API_URL}/scores/${studentId}`);
    return response.data;
};

export const addScore = async (scoreData: any) => {
    const response = await axios.post(`${API_URL}/scores`, scoreData);
    return response.data;
};

export const generateReport = async (studentId: string) => {
    const response = await axios.get(`${API_URL}/reports/${studentId}`);
    return response.data;
};