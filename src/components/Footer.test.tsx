import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
    afterEach(() => cleanup());

    it("renders a footer element", () => {
        render(<Footer />);
        expect(screen.getByRole("contentinfo")).toBeDefined();
    });

    it("renders the copyright text", () => {
        render(<Footer />);
        expect(screen.getByText(/RecipeBox/i)).toBeDefined();
    });

    it("renders the current year", () => {
        render(<Footer />);
        expect(screen.getByText(/2026/)).toBeDefined();
    });

    it("renders the tagline", () => {
        render(<Footer />);
        expect(
            screen.getByText(/Discover and share amazing recipes/i),
        ).toBeDefined();
    });
});
