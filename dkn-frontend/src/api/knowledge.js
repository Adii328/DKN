import api from './api';
import { sampleKnowledgeItems, sampleAdminDashboard, sampleAuditLogs } from '../data/sampleData';

export const createKnowledgeItem = async (data) => {
  try {
    const response = await api.post('/knowledge', data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getKnowledgeItems = async () => {
  try {
    const response = await api.get('/knowledge');
    return response.data;
  } catch (error) {
    // Use sample data if backend is not available
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
      return sampleKnowledgeItems;
    }
    throw error;
  }
};

export const getKnowledgeItemById = async (id) => {
  try {
    const response = await api.get(`/knowledge/${id}`);
    return response.data;
  } catch (error) {
    // Use sample data if backend is not available
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
      return sampleKnowledgeItems.find(item => item.id === parseInt(id));
    }
    throw error;
  }
};

export const searchKnowledge = async (keyword, tag) => {
  try {
    const params = {};
    if (keyword) params.q = keyword;
    if (tag) params.tag = tag;
    const response = await api.get('/search', { params });
    return response.data;
  } catch (error) {
    // Use sample data with local filtering if backend is not available
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
      return sampleKnowledgeItems.filter(item => {
        const matchesKeyword = !keyword || 
          item.title.toLowerCase().includes(keyword.toLowerCase()) ||
          item.description.toLowerCase().includes(keyword.toLowerCase());
        const matchesTag = !tag || item.tags.some(t => t.name.toLowerCase() === tag.toLowerCase());
        return matchesKeyword && matchesTag;
      });
    }
    throw error;
  }
};

export const getPendingItems = async () => {
  try {
    const response = await api.get('/governance/pending');
    return response.data;
  } catch (error) {
    // Use sample data if backend is not available
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
      return sampleKnowledgeItems.filter(item => item.status === 'PENDING_REVIEW');
    }
    throw error;
  }
};

export const reviewKnowledgeItem = async (id, reviewData) => {
  try {
    const response = await api.post(`/governance/review/${id}`, reviewData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Admin endpoints
export const getAdminDashboard = async () => {
  try {
    const response = await api.get('/admin/dashboard');
    return response.data;
  } catch (error) {
    // Use sample data if backend is not available or returns error
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      return sampleAdminDashboard;
    }
    throw error;
  }
};

export const getAuditLogs = async () => {
  try {
    const response = await api.get('/admin/audit-logs');
    return response.data;
  } catch (error) {
    // Use sample data if backend is not available or returns error
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      return sampleAuditLogs;
    }
    throw error;
  }
};

export const updateUserRole = async (userId, newRole) => {
  try {
    const response = await api.put(`/admin/users/${userId}/role`, { role: newRole });
    return response.data;
  } catch (error) {
    // For demo mode, update sample data
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      const user = sampleAdminDashboard.users.find(u => u.id === userId);
      if (user) {
        user.role = newRole;
        return user;
      }
      throw new Error('User not found');
    }
    throw error;
  }
};

export const forceApproveItem = async (itemId) => {
  try {
    const response = await api.post(`/admin/items/${itemId}/approve`, {});
    return response.data;
  } catch (error) {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      const item = sampleKnowledgeItems.find(i => i.id === itemId);
      if (item) {
        item.status = 'APPROVED';
        return item;
      }
      throw new Error('Item not found');
    }
    throw error;
  }
};

export const forceRejectItem = async (itemId) => {
  try {
    const response = await api.post(`/admin/items/${itemId}/reject`, {});
    return response.data;
  } catch (error) {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      const item = sampleKnowledgeItems.find(i => i.id === itemId);
      if (item) {
        item.status = 'REJECTED';
        return item;
      }
      throw new Error('Item not found');
    }
    throw error;
  }
};

export const disableUser = async (userId) => {
  try {
    const response = await api.put(`/admin/users/${userId}/disable`, {});
    return response.data;
  } catch (error) {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      const user = sampleAdminDashboard.users.find(u => u.id === userId);
      if (user) {
        user.active = false;
        return user;
      }
      throw new Error('User not found');
    }
    throw error;
  }
};

export const enableUser = async (userId) => {
  try {
    const response = await api.put(`/admin/users/${userId}/enable`, {});
    return response.data;
  } catch (error) {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response || error.response.status >= 400) {
      const user = sampleAdminDashboard.users.find(u => u.id === userId);
      if (user) {
        user.active = true;
        return user;
      }
      throw new Error('User not found');
    }
    throw error;
  }
};
