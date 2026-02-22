import api from './api';
import { sampleUsers } from '../data/sampleData';

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    // Fallback: Create mock user for demo/testing
    if (error.code === 'ERR_NETWORK' || !error.response) {
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: userData.role || 'CONSULTANT',
        itemsCreated: 0,
        reviewsSubmitted: 0
      };
      return newUser;
    }
    throw error;
  }
};

export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  } catch (error) {
    // Fallback: Check against sample data for demo/testing
    if (error.code === 'ERR_NETWORK' || !error.response) {
      const user = sampleUsers.find(u => u.email === credentials.email);
      
      if (user) {
        // In demo mode, accept any password
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          itemsCreated: user.itemsCreated,
          reviewsSubmitted: user.reviewsSubmitted
        };
      }
      
      throw new Error('Invalid email or password');
    }
    throw error;
  }
};

