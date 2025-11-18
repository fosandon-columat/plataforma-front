import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuthStore } from "../store/authStore";

export function useAuth() {
  const { user, accessToken, hydrateMe } = useAuthStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!user && accessToken) hydrateMe(); // intenta rehidratar si hay token
  }, [user, accessToken, hydrateMe]);

  // Si no hay user y ruta protegida, redirige a /signin guardando retorno
  useEffect(() => {
    const isPublic = pathname === "/signin" || pathname === "/signup" || pathname.startsWith("/public");
    if (!user && !isPublic) {
      navigate(`/signin?next=${encodeURIComponent(pathname)}`, { replace: true });
    }
  }, [user, pathname, navigate]);

  return { user, isAuthenticated: !!user };
}
