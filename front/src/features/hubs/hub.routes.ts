import type { RouteObject } from 'react-router';

export const hubRoutes: RouteObject = {
  path: 'hubs',
  children: [
    {
      index: true,
      lazy: async () => ({
        Component: (await import('./pages/list/HubListPage')).HubListPage,
      }),
    },
    {
      path: 'new',
      lazy: async () => ({
        Component: (await import('./pages/create/HubCreatePage')).HubCreatePage,
      }),
    },
    {
      path: 'detail/:id',
      lazy: async () => ({
        Component: (await import('./pages/detail/HubDetailPage')).HubDetailPage,
      }),
    },
    {
      path: 'edit/:id',
      lazy: async () => ({
        Component: (await import('./pages/edit/HubEditPage')).HubEditPage,
      }),
    },
  ],
};
