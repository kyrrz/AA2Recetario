import { ArrowLeft } from "lucide-react";
import { NavLink } from "react-router-dom";

type props = {
    bb: string;
};

export default function BackButton({ bb }: props) {
    return (
        <NavLink
            to="/"
            style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--primary)",
                fontWeight: "500",
                marginBottom: "1.5rem",
                transition: "color 0.2s ease",
                cursor: "pointer",
                border: "none",
                backgroundColor: "transparent",
                fontSize: "1rem",
                textDecoration: "none",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(255, 140, 66, 0.8)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--primary)";
            }}>
            <ArrowLeft size={20} />
            {bb}
        </NavLink>
    );
}
