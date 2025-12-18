import api from '../api/api';

const ENROLLMENT_SERVICE_URL = '/enrollments';

export const enrollmentService = {
    enrollStudent: async (studentId, courseId) => {
        const response = await api.post(`${ENROLLMENT_SERVICE_URL}/add?studentId=${studentId}&courseId=${courseId}`);
        return response.data;
    },

    getEnrollmentsByStudent: async (studentId) => {
        const response = await api.get(`${ENROLLMENT_SERVICE_URL}/student/${studentId}`);
        return response.data;
    },

    checkEnrollment: async (studentId, courseId) => {
        try {
            const response = await api.get(`${ENROLLMENT_SERVICE_URL}/check/${studentId}/${courseId}`);
            return response.data;
        } catch (error) {
            return null;
        }
    },

    deleteEnrollment: async (id) => {
        await api.delete(`${ENROLLMENT_SERVICE_URL}/${id}`);
    }
};
