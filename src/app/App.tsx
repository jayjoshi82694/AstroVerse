import { lazy, Suspense } from "react";
import { RouterProvider } from "react-router";
import { AuthProvider } from "../context/AuthContext";
import { router } from "./routes";

const AstroVerseAI = lazy(() => import("../components/AstroVerseAI"));

export default function AppRouter() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Suspense fallback={null}><AstroVerseAI /></Suspense>
    </AuthProvider>
  );
}
