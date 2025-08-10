import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Saves (creates or updates) a registration form.
 * @param {object} formData - The complete registration form data, including cvId.
 * @returns {Promise<object>} The saved registration data.
 */
export const saveRegistration = async (formData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/registration`, formData);
        return response.data;
    } catch (error) {
        console.error("API Error saving registration:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to save registration form.');
    }
};

/**
 * Fetches an existing registration form using the CV's ID.
 * @param {string} cvId - The MongoDB _id of the associated CV.
 * @returns {Promise<object|null>} The registration data or null if not found.
 */
export const getRegistrationByCvId = async (cvId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/registration/${cvId}`);
        return response.data;
    } catch (error) {
        console.error("API Error fetching registration:", error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch registration form.');
    }
};