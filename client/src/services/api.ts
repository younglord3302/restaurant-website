import axios from 'axios';
import { MenuItem, Restaurant, Review, Reservation, ReservationFormData } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const menuApi = {
  getAll: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);

    return api.get<MenuItem[]>(`/menu?${params.toString()}`);
  },

  getById: (id: number) => api.get<MenuItem>(`/menu/${id}`),
};

export const restaurantApi = {
  getInfo: () => api.get<Restaurant>('/restaurant'),
};

export const reviewsApi = {
  getAll: () => api.get<Review[]>('/reviews'),
};

export const reservationsApi = {
  create: (data: ReservationFormData) => api.post<Reservation>('/reservations', data),
  getAll: () => api.get<Reservation[]>('/reservations'),
};

export default api;
