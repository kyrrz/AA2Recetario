import { createContext, useContext, useEffect, useState } from "react";
import { getToken, meRequest } from "../auth/authApi.ts";
import type { AuthUser } from "../types/auth.ts";
import { useNavigate } from "react-router-dom";

type AuthContextType = {
    token: string | null;
    user: AuthUser | null;
    setToken: (t: string | null) => void;
    setUser: (u: AuthUser | null) => void;
    logout: () => void;
    loadingSession: boolean;
};

const AuthContext = createContext<AuthContextType>(null as any);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setTokenState] = useState<string | null>(getToken());
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loadingSession, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function load() {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const me = await meRequest(token);
                setUser(me);
            } catch {
                setUser(null);
                setTokenState(null);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [token]);

    const setToken = (t: string | null) => {
        setTokenState(t);
        if (t) localStorage.setItem("auth_token", t);
        else localStorage.removeItem("auth_token");
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        navigate("/login");
    };
    useEffect(() => {
        const handleExpired = () => {
            alert("Session expired. Please login again.");
            logout();
        };

        window.addEventListener("session-expired", handleExpired);

        return () => {
            window.removeEventListener("session-expired", handleExpired);
        };
    }, []);

    return (
        <AuthContext.Provider
            value={{ token, user, setToken, setUser, logout, loadingSession }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
