import api from '../config/api';

export interface Assistance {
  _id: string;
  heading: string;
  subheading: string;
  description: string;
  category: string;
  buttonText: string;
  path: string;
  createdAt?: string;
  updatedAt?: string;
}



export const fetchAssistances = async (): Promise<Assistance[]> => {
  try {
    
    const response = await api.get('/assistance');
    
    
    return response.data;
  } catch (error) {
    
    console.error("Failed to fetch assistance services:", error);
    
    
    throw new Error("Failed to fetch assistance services. Please try again later.");
  }
};

