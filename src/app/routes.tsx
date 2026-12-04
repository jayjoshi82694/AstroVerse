import { createBrowserRouter } from "react-router";
import ProtectedRoute from "../components/ProtectedRoute";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  { path: "/", Component: Home },
  { path: "/planet/:slug", lazy: async () => ({ Component: (await import("../pages/PlanetDetail")).default }) },
  { path: "/compare", lazy: async () => ({ Component: (await import("../pages/Compare")).default }) },
  { path: "/academy", lazy: async () => ({ Component: (await import("../pages/Academy")).default }) },
  { path: "/space-book", lazy: async () => ({ Component: (await import("../pages/SpaceBook")).default }) },
  { path: "/login", lazy: async () => ({ Component: (await import("../pages/Auth")).default }) },
  { path: "/signup", lazy: async () => ({ Component: (await import("../pages/Auth")).default }) },
  { path: "/forgot-password", lazy: async () => ({ Component: (await import("../pages/Auth")).default }) },
  { path: "/reset-password", lazy: async () => ({ Component: (await import("../pages/Auth")).default }) },
  {
    Component: ProtectedRoute,
    children: [
      { path: "/dashboard", lazy: async () => ({ Component: (await import("../pages/Dashboard")).default }) },
    ],
  },
  { path: "*", Component: Home },
]);
