import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

export const login = async (credentials: { email: string; password: string }) => {
    try {
        const response = await axios.post(`${API_URL}/login`, credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    } catch (error: any) {
        throw new Error(error?.response?.data?.message || 'Login failed');
    }
};

export const register = async (userData: any) => {
    try {
        const response = await axios.post(`${API_URL}/register`, userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    } catch (error: any) {
        throw new Error(error?.response?.data?.message || 'Registration failed');
    }
};

export const logout = () => {
    localStorage.removeItem('token');
};