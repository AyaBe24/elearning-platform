import api from '../api/api';

const COURSE_SERVICE_URL = '/courses';

export const courseService = {
    getAllCourses: async () => {
        const response = await api.get(COURSE_SERVICE_URL);
        return response.data;
    },

    getCourseById: async (id) => {
        const response = await api.get(`${COURSE_SERVICE_URL}/${id}`);
        return response.data;
    },

    createCourse: async (courseData) => {
        const response = await api.post(COURSE_SERVICE_URL, courseData);
        return response.data;
    },

    getCoursesByTeacher: async (teacherId) => {
        const response = await api.get(`${COURSE_SERVICE_URL}/teacher/${teacherId}`);
        return response.data;
    },

    deleteCourse: async (id) => {
        await api.delete(`${COURSE_SERVICE_URL}/${id}`);
    }
};
