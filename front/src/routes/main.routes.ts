import { createBrowserRouter } from 'react-router';
import { hubRoutes } from '@/features/hubs/hub.routes';
import { authroutes } from '@/features/auth/auth.routes';
import { MainLayout } from '@/layouts/MainLayout';
import { Homepage } from '@/features/homepage/Homepage';

const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [{ index: true, Component: Homepage }, authroutes, hubRoutes],
  },
]);

export default router;
