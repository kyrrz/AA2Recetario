import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import BackButton from "./BackButton";

function renderBackButton(bb: string = "Back") {
    return render(
        <MemoryRouter>
            <BackButton bb={bb} />
        </MemoryRouter>,
    );
}

describe("BackButton", () => {
    afterEach(() => cleanup());

    it("renders a link to /", () => {
        renderBackButton();
        expect(screen.getByRole("link").getAttribute("href")).toBe("/");
    });

    it("renders the label passed via bb prop", () => {
        renderBackButton("Back to recipes");
        expect(screen.getByText("Back to recipes")).toBeDefined();
    });

    it("renders an arrow icon", () => {
        const { container } = renderBackButton();
        expect(container.querySelector("svg")).not.toBeNull();
    });

    it("renders different labels correctly", () => {
        renderBackButton("Go back");
        expect(screen.getByText("Go back")).toBeDefined();
    });
});
