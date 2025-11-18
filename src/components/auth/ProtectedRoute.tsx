import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuthStore } from "../../store/authStore";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { accessToken } = useAuthStore(); // o usa "user" si prefieres
  const location = useLocation();

  if (!accessToken) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/signin?next=${next}`} replace />;
  }

  return <>{children}</>;
}
