import { api } from './api';

export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResult = {
  token?: string;
  data: any;
};

export async function login(payload: LoginPayload): Promise<LoginResult> {
  const res = await api.post('/login', payload);
  const token = res.data?.data?.token ?? res.data?.token;
  return { token, data: res.data };
}

export type RegisterPayload = {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
};

export async function registerUser(payload: RegisterPayload): Promise<any> {
  const res = await api.post('/registration', payload);
  return res.data;
}

export function logout(): void {
  try {
    localStorage.removeItem('token');
  } finally {
    if (typeof window !== 'undefined') {
      window.location.assign('/login');
    }
  }
}
