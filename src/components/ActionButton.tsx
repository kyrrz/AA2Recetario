import { NavLink, useLocation } from "react-router-dom";
import { Home, Mail, Heart, Shield } from "lucide-react";

type props = {
    action: string;
    to: string;
};

const navItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.5rem 1rem",
    borderRadius: "calc(var(--radius) - 0.25rem)",
    fontWeight: "500",
    transition: "all 0.2s ease",
    cursor: "pointer",
};

export default function ActionButton({ action, to }: props) {
    const location = useLocation();
    return (
        <NavLink
            to={to}
            style={{
                ...navItemStyle,
                backgroundColor:
                    location.pathname === to
                        ? "var(--primary)"
                        : "rgba(82, 183, 136, 0.2)",
                color: location.pathname === to ? "white" : "var(--fg)",
                boxShadow:
                    location.pathname === to
                        ? "0 4px 6px rgba(0, 0, 0, 0.1)"
                        : "none",
            }}>
            {action === "Home" ? (
                <Home size={20} />
            ) : action === "Favorites" ? (
                <Heart size={20} />
            ) : action === "Subscribe" ? (
                <Mail size={20} />
            ) : action === "Admin" ? (
                <Shield size={20} color="red" />
            ) : null}

            <span style={{ display: "none" }} className="nav-text">
                {action}
            </span>
        </NavLink>
    );
}
