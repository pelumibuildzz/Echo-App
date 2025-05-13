import api from './api';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '@/types/auth';

export const login = async (credentials: LoginCredentials): Promise<string> => {
  const response = await api.post<AuthResponse>('/api/auth/login', credentials);
  const token = response.data.data as string;
  localStorage.setItem('token', token);
  return token;
};

export const register = async (credentials: RegisterCredentials): Promise<User> => {
  const response = await api.post<AuthResponse>('/api/auth/register', credentials);
  return response.data.data as User;
};

export const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const response = await api.get<AuthResponse>('/api/auth/me');
    return response.data.data as User;
  } catch {
    return null;
  }
};