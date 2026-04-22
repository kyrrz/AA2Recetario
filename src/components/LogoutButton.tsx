import { useNavigate } from "react-router-dom";
import { clearToken } from "../auth/authApi.ts";

export default function LogoutButton({
    setToken,
    clearFavorites,
}: {
    setToken: (token: string | null) => void;
    clearFavorites: () => void;
}) {
    const navigate = useNavigate();

    function handleLogout() {
        clearToken();

        setToken(null);
        clearFavorites();
        navigate("/");
    }

    return (
        <button
            onClick={handleLogout}
            style={{
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
            }}>
            Logout
        </button>
    );
}
