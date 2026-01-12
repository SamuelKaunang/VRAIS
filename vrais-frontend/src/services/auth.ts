import api from '@/lib/axios';
import Cookies from 'js-cookie';
import { LoginInput, RegisterInput } from '@/lib/validations/auth';

interface AuthResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    username: string;
    role: string;
  };
}

export const loginUser = async (data: LoginInput): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/auth/login', data);

  // Store token in cookie
  const { access_token } = response.data;
  Cookies.set('vrais_token', access_token, {
    expires: 1,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });

  // Store user data in localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem('vrais_user', JSON.stringify(response.data.user));
  }

  return response.data;
};

export const registerUser = async (data: RegisterInput) => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

export const logoutUser = () => {
  Cookies.remove('vrais_token');
  if (typeof window !== 'undefined') {
    localStorage.removeItem('vrais_user');
    window.location.href = '/login';
  }
};
