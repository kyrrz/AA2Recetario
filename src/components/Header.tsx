import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import ThemeButton from "./ThemeButton";

export default function Header() {
    return (
        <header
            style={{
                position: "sticky",
                top: 0,
                zIndex: 50,
                backgroundColor: "var(--card)",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                borderBottom: "1px solid var(--border)",
            }}>
            <div
                style={{
                    maxWidth: "80rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: "4rem",
                }}>
                <NavLink
                    to="/"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        cursor: "pointer",
                        transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget.style.color as any) = "var(--primary)";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget.style.color as any) = "inherit";
                    }}>
                    <div
                        style={{
                            width: "2.5rem",
                            height: "2.5rem",
                            background:
                                "linear-gradient(135deg, var(--primary), var(--accent))",
                            borderRadius: "calc(var(--radius) - 0.25rem)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.125rem",
                            fontWeight: "bold",
                            color: "white",
                        }}>
                        🍳
                    </div>
                    <span
                        style={{
                            display: "none",
                            fontSize: "1.25rem",
                            fontWeight: "bold",
                        }}
                        className="logo-text">
                        RecipeBox
                    </span>
                </NavLink>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                    }}>
                    <ThemeButton />
                    <Navbar />
                </div>
            </div>
        </header>
    );
}
