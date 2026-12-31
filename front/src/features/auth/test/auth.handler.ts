import { http, HttpResponse } from 'msw';
import type { User } from '../auth.schema';
import { server } from '@/test/server';

export const ME_URL = 'http://localhost:3000/api/me';

export const mockMeApi = (user: User) => {
  server.use(http.get(ME_URL, () => HttpResponse.json(user)));
};
