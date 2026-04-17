import ActionButton from "./ActionButton";
import { useAuth } from "../contexts/AuthContext";
import { NavLink } from "react-router-dom";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
    const { token, user, logout } = useAuth();

    return (
        <nav style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <ActionButton action="Home" to="/" />
            {!token ? (
                <>
                    <ActionButton action="Login" to="/login" />
                    <ActionButton action="Register" to="/register" />
                </>
            ) : (
                <>
                    <ActionButton action="Favorites" to="/favorites" />
                    <ActionButton action="Subscribe" to="/subscribe" />
                    <ActionButton action={String(user?.username)} to="/me" />
                    <LogoutButton setToken={logout} />
                </>
            )}
            {user?.role === "admin" && (
                <ActionButton action="Admin Panel" to="/admin" />
            )}
        </nav>
    );
}
