export type Theme = "light" | "dark";

const THEME_KEY = "theme";

export function getTheme(): Theme {
    return (localStorage.getItem(THEME_KEY) as Theme) || "light";
}

export function setTheme(theme: Theme) {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute("data-theme", theme);
}

export function toggleTheme() {
    const current = getTheme();
    const next = current === "light" ? "dark" : "light";

    setTheme(next);
    return next;
}
