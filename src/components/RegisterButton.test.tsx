import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { MemoryRouter } from "react-router-dom";

import RegisterButton from "./RegisterButton";

describe("RegisterButton", () => {
    afterEach(() => cleanup());

    it("renders a link to /register", () => {
        render(
            <MemoryRouter>
                <RegisterButton />
            </MemoryRouter>,
        );
        expect(screen.getByRole("link").getAttribute("href")).toBe("/register");
    });

    it("renders the Register label", () => {
        render(
            <MemoryRouter>
                <RegisterButton />
            </MemoryRouter>,
        );
        expect(screen.getByText("Register")).toBeDefined();
    });
});
