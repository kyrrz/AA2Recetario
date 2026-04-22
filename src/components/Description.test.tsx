import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import Description from "./Description";

describe("Description", () => {
    afterEach(() => cleanup());

    it("renders the description text", () => {
        render(<Description description="A tasty recipe app" />);
        expect(screen.getByText("A tasty recipe app")).toBeDefined();
    });

    it("renders as a paragraph element", () => {
        render(<Description description="Hello" />);
        expect(screen.getByText("Hello").tagName.toLowerCase()).toBe("p");
    });

    it("renders different description strings correctly", () => {
        render(<Description description="Find your next favorite meal." />);
        expect(screen.getByText("Find your next favorite meal.")).toBeDefined();
    });
});
