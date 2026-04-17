import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RequireAuth({ children }: { children: ReactNode }) {
    const { token, loadingSession } = useAuth();
    const location = useLocation();

    if (loadingSession) {
        return <p>Cargando sesión...</p>;
    }

    if (!token) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <>{children}</>;
}
