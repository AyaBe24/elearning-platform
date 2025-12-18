import api from '../api/api';

const AUTH_SERVICE_URL = '/auth';
const STUDENT_SERVICE_URL = '/students';
const TEACHER_SERVICE_URL = '/teachers';

export const authService = {
    login: async (email, password) => {
        const response = await api.post(`${AUTH_SERVICE_URL}/login`, { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },

    // Generic register (deprecated/unused now?) 
    register: async (userData) => {
        const response = await api.post(`${AUTH_SERVICE_URL}/register`, userData);
        return response.data;
    },

    registerStudent: async (studentData) => {
        // Student Controller expects a Student object. 
        // Assuming Student object has basic fields matching form data.
        const response = await api.post(`${STUDENT_SERVICE_URL}/create`, studentData);
        return response.data;
    },

    registerTeacher: async (teacherData) => {
        const response = await api.post(`${TEACHER_SERVICE_URL}/create`, teacherData);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
    },

    getCurrentUser: () => {
        const token = localStorage.getItem('token');
        if (!token) return null;
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            return JSON.parse(jsonPayload);
        } catch (e) {
            return null;
        }
    },

    getAllUsers: async () => {
        const response = await api.get(`${AUTH_SERVICE_URL}/users`);
        return response.data;
    },

    deleteUser: async (id) => {
        await api.delete(`${AUTH_SERVICE_URL}/users/${id}`);
    }
};
