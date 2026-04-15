import { Moon, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export default function ThemeButton() {
    const { theme, toggleTheme } = useTheme();
    return (
        <button
            onClick={toggleTheme}
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.5rem",
                height: "2.5rem",
                borderRadius: "calc(var(--radius) - 0.25rem)",
                backgroundColor: "var(--muted)",
                border: "none",
                cursor: "pointer",
                color: "var(--fg)",
                transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(1.05)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "var(--muted)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(1)";
            }}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
    );
}
