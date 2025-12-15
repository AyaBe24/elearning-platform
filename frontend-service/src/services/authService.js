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
    }
};
