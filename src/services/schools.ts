import api from './api';
import { School, SchoolSearchParams, SchoolListResponse, CreateSchoolData } from '@/types/school';

export const schoolsService = {
  async searchSchools(params: SchoolSearchParams): Promise<SchoolListResponse> {
    const response = await api.get('/schools/', { params });
    return response.data;
  },

  async getAllSchools(): Promise<School[]> {
    const response = await api.get('/schools/all');
    return response.data;
  },

  async getSchoolById(id: string): Promise<School> {
    const response = await api.get(`/schools/${id}`);
    return response.data;
  },

  async createSchool(data: CreateSchoolData): Promise<School> {
    const response = await api.post('/schools/', data);
    return response.data;
  },

  async updateSchool(id: string, data: Partial<CreateSchoolData>): Promise<School> {
    const response = await api.put(`/schools/${id}`, data);
    return response.data;
  },

  async deleteSchool(id: string): Promise<void> {
    await api.delete(`/schools/${id}`);
  },
};
