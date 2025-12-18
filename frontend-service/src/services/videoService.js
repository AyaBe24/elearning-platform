import api from '../api/api';

const VIDEO_SERVICE_URL = '/api/videos';

export const videoService = {
    addVideo: async (courseId, videoData) => {
        const response = await api.post(`${VIDEO_SERVICE_URL}?courseId=${courseId}`, videoData);
        return response.data;
    },

    getVideosByCourse: async (courseId) => {
        const response = await api.get(`${VIDEO_SERVICE_URL}/course/${courseId}`);
        return response.data;
    },

    getYoutubeInfo: async (videoId) => {
        const response = await api.get(`${VIDEO_SERVICE_URL}/youtube/${videoId}`);
        return response.data;
    }
};
