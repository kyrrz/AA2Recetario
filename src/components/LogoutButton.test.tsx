import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import LogoutButton from "./LogoutButton";


const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});


vi.mock("../auth/authApi", () => ({
    clearToken: vi.fn(),
}));

import { clearToken } from "../auth/authApi";

function renderLogoutButton(setToken = vi.fn(), clearFavorites = vi.fn()) {
    return {
        setToken,
        clearFavorites,
        ...render(
            <MemoryRouter>
                <LogoutButton
                    setToken={setToken}
                    clearFavorites={clearFavorites}
                />
            </MemoryRouter>,
        ),
    };
}


describe("LogoutButton", () => {
    afterEach(() => {
        cleanup(); 
    });

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders the logout button", () => {
        renderLogoutButton();
        expect(screen.getByRole("button", { name: /logout/i })).toBeDefined();
    });

    it("calls clearToken on click", async () => {
        const user = userEvent.setup();
        renderLogoutButton();

        await user.click(screen.getByRole("button", { name: /logout/i }));

        expect(clearToken).toHaveBeenCalledTimes(1);
    });

    it("calls setToken(null) on click", async () => {
        const user = userEvent.setup();
        const setToken = vi.fn();
        renderLogoutButton(setToken);

        await user.click(screen.getByRole("button", { name: /logout/i }));

        expect(setToken).toHaveBeenCalledTimes(1);
        expect(setToken).toHaveBeenCalledWith(null);
    });

    it("calls clearFavorites on click", async () => {
        const user = userEvent.setup();
        const clearFavorites = vi.fn();
        renderLogoutButton(vi.fn(), clearFavorites);

        await user.click(screen.getByRole("button", { name: /logout/i }));

        expect(clearFavorites).toHaveBeenCalledTimes(1);
    });

    it("navigates to / on click", async () => {
        const user = userEvent.setup();
        renderLogoutButton();

        await user.click(screen.getByRole("button", { name: /logout/i }));

        expect(mockNavigate).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith("/");
    });

    it("calls all side effects in a single click", async () => {
        const user = userEvent.setup();
        const setToken = vi.fn();
        const clearFavorites = vi.fn();
        renderLogoutButton(setToken, clearFavorites);

        await user.click(screen.getByRole("button", { name: /logout/i }));

        expect(clearToken).toHaveBeenCalledTimes(1);
        expect(setToken).toHaveBeenCalledWith(null);
        expect(clearFavorites).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith("/");
    });

    it("does not call side effects if button is not clicked", () => {
        const setToken = vi.fn();
        const clearFavorites = vi.fn();
        renderLogoutButton(setToken, clearFavorites);

        expect(clearToken).not.toHaveBeenCalled();
        expect(setToken).not.toHaveBeenCalled();
        expect(clearFavorites).not.toHaveBeenCalled();
        expect(mockNavigate).not.toHaveBeenCalled();
    });
});
