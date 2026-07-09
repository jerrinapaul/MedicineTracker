import axios from 'axios';

const API_BASE_URL = 'http://localhost:5135/api/medicines';

export const getAllMedicines = async () => {
  try {
        const response = await axios.get(API_BASE_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching medicines:', error);
        throw error;
    }
};

export const addMedicine = async (medicine) => {
  try {
        const response = await axios.post(API_BASE_URL, medicine);
        return response.data;
    } catch (error) {   
        console.error('Error adding medicine:', error);
        throw error;
    }
};