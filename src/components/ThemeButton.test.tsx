import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach } from "vitest";
import ThemeButton from "./ThemeButton";

describe("ThemeButton", () => {
    beforeEach(() => {
        localStorage.clear();
        document.documentElement.className = "";
    });

    it("renders button", () => {
        render(<ThemeButton />);
        expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("toggles theme to dark", async () => {
        const user = userEvent.setup();

        const button = screen.getByRole("button");

        await user.click(button);

        expect(localStorage.getItem("theme")).toBe("dark");
        expect(document.documentElement.classList.contains("dark")).toBe(true);
    });

    it("toggles theme back to light", async () => {
        const user = userEvent.setup();

        localStorage.setItem("theme", "dark");

        const button = screen.getByRole("button");

        await user.click(button);

        expect(localStorage.getItem("theme")).toBe("light");
        expect(document.documentElement.classList.contains("dark")).toBe(false);
    });
});
