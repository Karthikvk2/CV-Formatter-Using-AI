import axios from 'axios';
import { API_URL } from '../utils/constants';

export const formatCvApi = async (file) => {
    const formData = new FormData();
    formData.append('cvFile', file);

    try {
        const response = await axios.post(API_URL, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    } catch (err) {
        console.error("API Error:", err);
        const errorMessage = err.response?.data?.message || 'An unknown error occurred while communicating with the server.';
        throw new Error(errorMessage);
    }
};