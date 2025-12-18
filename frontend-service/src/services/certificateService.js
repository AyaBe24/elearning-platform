import api from '../api/api';

const CERTIFICATE_SERVICE_URL = '/certificates';

export const certificateService = {
    generateCertificate: async (studentId, courseId) => {
        const response = await api.post(`${CERTIFICATE_SERVICE_URL}/generate`, null, {
            params: { studentId, courseId }
        });
        return response.data;
    }
};
