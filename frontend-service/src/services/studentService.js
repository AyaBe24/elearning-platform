import api from '../api/api';

const STUDENT_SERVICE_URL = '/students';

export const studentService = {
    getStudentByEmail: async (email) => {
        const response = await api.get(`${STUDENT_SERVICE_URL}/email/${email}`);
        return response.data;
    },

    getAllStudents: async () => {
        const response = await api.get(STUDENT_SERVICE_URL);
        return response.data;
    },

    deleteStudent: async (id) => {
        await api.delete(`${STUDENT_SERVICE_URL}/${id}`);
    }
};
