// Centralized API endpoint helpers
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

export const endpoints = {
  todos: (id?: string) => `${API_BASE}/todos${id ? `/${id}` : ''}`,
  todoToggle: (id: string) => `${API_BASE}/todos/${id}/toggle`,
  users: (id?: string) => `${API_BASE}/users${id ? `/${id}` : ''}`,
  authLogin: () => `${API_BASE}/auth/login`,
  authRegister: () => `${API_BASE}/auth/register`,
  health: () => `${API_BASE}/health`,
};

export function buildUrl(path: string) {
  if (path.startsWith('http')) return path;
  return `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`;
}

export default endpoints;
