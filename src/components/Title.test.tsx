import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import Title from "./Title";

describe("Title", () => {
    afterEach(() => cleanup());

    it("renders the title text", () => {
        render(<Title title="Discover Amazing Recipes" />);
        expect(screen.getByText("Discover Amazing Recipes")).toBeDefined();
    });

    it("renders as an h1 element", () => {
        render(<Title title="Hello" />);
        expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
    });

    it("renders different titles correctly", () => {
        render(<Title title="My Dashboard" />);
        expect(screen.getByText("My Dashboard")).toBeDefined();
    });
});
