import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (email: string, password: string, name: string) =>
    api.post('/auth/register', { email, password, name }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me'),
};

export const booksAPI = {
  list: (search?: string) =>
    api.get('/books', { params: { search } }),
  get: (id: number) =>
    api.get(`/books/${id}`),
  create: (data: any) =>
    api.post('/books', data),
  update: (id: number, data: any) =>
    api.put(`/books/${id}`, data),
  delete: (id: number) =>
    api.delete(`/books/${id}`),
};

export const borrowingsAPI = {
  list: () =>
    api.get('/borrowings'),
  create: (bookId: number) =>
    api.post('/borrowings', { bookId }),
  return: (id: number) =>
    api.post(`/borrowings/${id}/return`),
  statistics: () =>
    api.get('/borrowings/statistics'),
};

export const categoriesAPI = {
  list: () =>
    api.get('/categories'),
  create: (data: any) =>
    api.post('/categories', data),
  update: (id: number, data: any) =>
    api.put(`/categories/${id}`, data),
  delete: (id: number) =>
    api.delete(`/categories/${id}`),
};

export default api;
