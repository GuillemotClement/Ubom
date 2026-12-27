import type { RouteObject } from 'react-router';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
export const authroutes: RouteObject = {
  path: 'auth',
  children: [
    { path: 'login', Component: LoginPage },
    { path: 'register', Component: RegisterPage },
  ],
};
