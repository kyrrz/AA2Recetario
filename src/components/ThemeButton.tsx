import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeButton() {
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        return (localStorage.getItem("theme") as "light" | "dark") || "light";
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    }

    return (
        <button
            aria-label="theme-toggle"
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
