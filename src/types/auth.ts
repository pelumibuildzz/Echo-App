export interface User {
  id: string;
  name: string;
  email: string;
  role?: 'user' | 'council';
}

export interface AuthResponse {
  success: boolean;
  data: string | User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
}