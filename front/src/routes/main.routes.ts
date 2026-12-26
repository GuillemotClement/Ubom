import { createBrowserRouter } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import Homepage from '../features/homepage/Homepage';
import { hubRoutes } from '@/features/hubs/hub.routes';
import { authroutes } from '@/features/auth/auth.routes';

const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [{ index: true, Component: Homepage }, authroutes, hubRoutes],
  },
]);

export default router;
