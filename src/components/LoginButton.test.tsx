import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import LoginButton from "./LoginButton";

describe("LoginButton", () => {
    afterEach(() => cleanup());

    it("renders a link to /login", () => {
        render(
            <MemoryRouter>
                <LoginButton />
            </MemoryRouter>,
        );
        expect(screen.getByRole("link").getAttribute("href")).toBe("/login");
    });

    it("renders the Login label", () => {
        render(
            <MemoryRouter>
                <LoginButton />
            </MemoryRouter>,
        );
        expect(screen.getByText("Login")).toBeDefined();
    });
});
