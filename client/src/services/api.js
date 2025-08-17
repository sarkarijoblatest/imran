import axios from 'axios';
import useAuthStore from '../store/authStore';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((req) => {
  const { token } = useAuthStore.getState();
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const signup = (formData) => API.post('/auth/signup', formData);
export const login = (formData) => API.post('/auth/login', formData);

// User profile API calls
export const getUserProfile = (id) => API.get(`/users/${id}`);
export const updateUserProfile = (id, formData) => API.put(`/users/${id}`, formData);


export default API;
