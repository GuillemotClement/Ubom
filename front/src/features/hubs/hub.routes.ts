import type { RouteObject } from "react-router";

export const hubRoutes: RouteObject = {
  path: "hubs",
  children: [
    {
      index: true,
      lazy: async () => ({
        Component: (await import("./pages/list/HubListPage")).default,
      }),
    },
    {
      path: "new",
      lazy: async () => ({
        Component: (await import("./pages/create/HubCreatePage")).default,
      }),
    },
    {
      path: "detail/:id",
      lazy: async () => ({
        Component: (await import("./pages/detail/HubDetailPage")).default,
      }),
    },
    {
      path: "edit/:id",
      lazy: async () => ({
        Component: (await import("./pages/edit/HubEditPage")).default,
      }),
    },
  ],
};
