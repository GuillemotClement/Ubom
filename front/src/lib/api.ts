import axios from 'axios';
export const api = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
  // envoie et reçoit le cookie de session httpOnly posé par l'API (autre origine)
  withCredentials: true,
});
