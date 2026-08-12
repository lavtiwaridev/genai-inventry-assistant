const API_URL = 'http://localhost:3001/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

const api = {
  getAll: async (resource) => {
    const response = await fetch(`${API_URL}/${resource}`, { headers: getHeaders() });
    if (!response.ok) throw new Error(`Failed to fetch ${resource}`);
    return response.json();
  },

  create: async (resource, data) => {
    const response = await fetch(`${API_URL}/${resource}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to create ${resource}`);
    }
    return response.json();
  },

  update: async (resource, id, data) => {
    const response = await fetch(`${API_URL}/${resource}/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to update ${resource}`);
    }
    return response.json();
  },

  remove: async (resource, id) => {
    const response = await fetch(`${API_URL}/${resource}/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to delete ${resource}`);
    }
    return response.json();
  }
};

export default api;
