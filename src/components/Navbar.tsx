import ActionButton from "./ActionButton";
import { useAuth } from "../contexts/AuthContext";
import LogoutButton from "./LogoutButton";
import { useFavorites } from "../contexts/FavoriteContext";

export default function Navbar() {
    const { token, user, logout } = useAuth();
    const { clearFavorites } = useFavorites();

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
                    <LogoutButton
                        setToken={logout}
                        clearFavorites={clearFavorites}
                    />
                </>
            )}
            {user?.role === "admin" && (
                <ActionButton action="Admin" to="/admin" />
            )}
        </nav>
    );
}
