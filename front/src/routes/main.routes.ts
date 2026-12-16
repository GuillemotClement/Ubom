import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Homepage from "../features/homepage/Homepage";
import LoginPage from "@/features/auth/login/LoginPage";
import RegisterPage from "@/features/auth/register/RegisterPage";
import HubPage from "@/features/hubs/pages/HubPage";
import HubCreatePage from "@/features/hubs/pages/HubCreatePage";
import HubDetailPage from "@/features/hubs/pages/HubDetailPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Homepage,
      },
      {
        path: "auth",
        children: [
          {
            path: "login",
            Component: LoginPage,
          },
          {
            path: "register",
            Component: RegisterPage,
          },
        ],
      },
      {
        path: "hubs",
        Component: HubPage,
      },
      {
        path: "hubs/new",
        Component: HubCreatePage,
      },
      {
        path: "hubs/:id",
        Component: HubDetailPage,
      },
    ],
  },
]);

export default router;
