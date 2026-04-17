import { useNavigate } from "react-router-dom";
import { clearToken } from "../auth/authApi";

export default function LogoutButton({
    setToken,
}: {
    setToken: (token: string | null) => void;
}) {
    const navigate = useNavigate();

    function handleLogout() {
        clearToken();

        setToken(null);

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
