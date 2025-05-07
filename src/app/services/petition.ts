import api from '../lib/axios';
import { Petition } from '../types/petition';

export const petitionService = {
  getAll: async (category?: string) => {
    const response = await api.get<{ success: boolean; data: Petition[] }>(
      '/petitions',
      { params: { category } }
    );
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<{ success: boolean; data: Petition }>(
      `/petitions/${id}`
    );
    return response.data;
  },

  create: async (data: Pick<Petition, 'title' | 'category' | 'description'>) => {
    const response = await api.post<{ success: boolean; data: Petition }>(
      '/petitions',
      data
    );
    return response.data;
  },

  getUserPetitions: async () => {
    const response = await api.get<{ success: boolean; data: Petition[] }>(
      '/petitions/user'
    );
    return response.data;
  }
};