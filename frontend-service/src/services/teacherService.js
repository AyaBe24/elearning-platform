import api from '../api/api';

const TEACHER_SERVICE_URL = '/teachers';

export const teacherService = {
    getTeacherByEmail: async (email) => {
        // Assuming we might need to find teacher by email similar to student
        // But wait, the backend TeacherController doesn't have getByEmail.
        // We might need to fetch all and filter, or add endpoint.
        // Let's check if we can add endpoint or if we can use ID from token if available.
        // For now, let's assume we need to add getByEmail to backend or use a workaround.
        // Actually, let's add the endpoint to backend first to be clean.
        const response = await api.get(`${TEACHER_SERVICE_URL}`);
        const teachers = response.data;
        return teachers.find(t => t.email === email);
    },

    getAllTeachers: async () => {
        const response = await api.get(TEACHER_SERVICE_URL);
        return response.data;
    },

    deleteTeacher: async (id) => {
        await api.delete(`${TEACHER_SERVICE_URL}/${id}`);
    }
};
