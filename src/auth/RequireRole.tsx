import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

type Role = "user" | "admin";

export default function RequireRole({
    children,
    allowedRoles,
}: {
    children: ReactNode;
    allowedRoles: Role[];
}) {
    const { user, loadingSession, token } = useAuth();

    if (loadingSession) return <p>Cargando sesión...</p>;

    if (!token) return <Navigate to="/login" replace />;

    const role = user?.role as Role;

    if (!role || !allowedRoles.includes(role)) {
        return <Navigate to="/me" replace />;
    }

    return <>{children}</>;
}
