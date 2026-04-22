import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";

vi.mock("./Navbar", () => ({
    default: () => <nav data-testid="navbar" />,
}));

vi.mock("./ThemeButton", () => ({
    default: () => <button data-testid="theme-button" />,
}));

function renderHeader() {
    return render(
        <MemoryRouter>
            <Header />
        </MemoryRouter>,
    );
}

describe("Header", () => {
    afterEach(() => cleanup());

    it("renders a header element", () => {
        renderHeader();
        expect(screen.getByRole("banner")).toBeDefined();
    });

    it("renders a link to / for the logo", () => {
        renderHeader();
        const homeLink = screen
            .getAllByRole("link")
            .find((l) => l.getAttribute("href") === "/");
        expect(homeLink).toBeDefined();
    });

    it("renders the logo emoji", () => {
        renderHeader();
        expect(screen.getByText("🍳")).toBeDefined();
    });

    it("renders the RecipeBox brand name", () => {
        renderHeader();
        expect(screen.getByText("RecipeBox")).toBeDefined();
    });

    it("renders the Navbar", () => {
        renderHeader();
        expect(screen.getByTestId("navbar")).toBeDefined();
    });

    it("renders the ThemeButton", () => {
        renderHeader();
        expect(screen.getByTestId("theme-button")).toBeDefined();
    });
});
