import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const api = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function fetchMe() {
  const { data } = await api.get('/auth/me');
  return data;
}

export async function fetchLevels() {
  const { data } = await api.get('/levels');
  return data;
}

export async function trackActivityStarted(payload) {
  const { data } = await api.post('/activity/start', payload);
  return data;
}

export async function trackActivityCompleted(payload) {
  const { data } = await api.post('/activity/complete', payload);
  return data;
}

export async function login(credentials) {
  const { data } = await api.post('/auth/login', credentials);
  return data;
}

export async function register(userData) {
  const { data } = await api.post('/auth/register', userData);
  return data;
}

export async function logout() {
  const { data } = await api.post('/auth/logout');
  return data;
}

export async function forgotPassword(payload) {
  const { data } = await api.post('/auth/forgot-password', payload);
  return data;
}

export async function verifyResetCode(payload) {
  const { data } = await api.post('/auth/verify-reset-code', payload);
  return data;
}

export async function resetPassword(payload) {
  const { data } = await api.post('/auth/reset-password', payload);
  return data;
}

export async function backupTotal() {
  const { data } = await api.post('/admin/backup/total');
  return data;
}

export async function backupPartial(collections) {
  const { data } = await api.post('/admin/backup/partial', { collections });
  return data;
}

export async function listBackups() {
  const { data } = await api.get('/admin/backups');
  return data;
}

export async function fetchChatMessages() {
  const { data } = await api.get('/chat');
  return data;
}

export async function sendChatMessage(payload) {
  const { data } = await api.post('/chat/send', payload);
  return data;
}