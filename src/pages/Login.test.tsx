/**
 * Feature: Login Page
 *
 * As a registered user
 * I want to log in with my credentials
 * So that I can access my personalized content
 */

import {
    render,
    screen,
    cleanup,
    fireEvent,
    waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";

vi.mock("../components/Layout", () => ({
    default: ({ children }: { children: React.ReactNode }) => (
        <div>{children}</div>
    ),
}));

vi.mock("../components/BackButton", () => ({
    default: ({ bb }: { bb: string }) => <a href="/">{bb}</a>,
}));

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return { ...actual, useNavigate: () => mockNavigate };
});

const mockLoginRequest = vi.fn();
const mockMeRequest = vi.fn();
vi.mock("../auth/authApi", () => ({
    loginRequest: (...args: unknown[]) => mockLoginRequest(...args),
    meRequest: (...args: unknown[]) => mockMeRequest(...args),
}));

const mockSetToken = vi.fn();
const mockSetUser = vi.fn();
vi.mock("../contexts/AuthContext", () => ({
    useAuth: () => ({ setToken: mockSetToken, setUser: mockSetUser }),
}));

const MOCK_USER = {
    id: "1",
    username: "ana",
    email: "ana@test.com",
    role: "user",
};

function renderLogin() {
    return render(
        <MemoryRouter>
            <Login />
        </MemoryRouter>,
    );
}

async function fillAndSubmit(email: string, password: string) {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Email"), email);
    await user.type(screen.getByPlaceholderText("Password"), password);
    fireEvent.submit(screen.getByRole("button", { name: /login/i }));
}


describe("Feature: Login Page", () => {
    beforeEach(() => {
        mockLoginRequest.mockResolvedValue("mock-token");
        mockMeRequest.mockResolvedValue(MOCK_USER);
    });

    afterEach(() => {
        vi.clearAllMocks();
        cleanup();
    });

    describe("Scenario: User visits the login page", () => {
        it(`
            Given the user navigates to /login
            When the page loads
            Then the Login heading is visible
        `, () => {
            renderLogin();
            expect(
                screen.getByRole("heading", { name: /login/i }),
            ).toBeDefined();
        });

        it(`
            Given the user navigates to /login
            When the page loads
            Then the email and password inputs are visible
        `, () => {
            renderLogin();
            expect(screen.getByPlaceholderText("Email")).toBeDefined();
            expect(screen.getByPlaceholderText("Password")).toBeDefined();
        });

        it(`
            Given the user navigates to /login
            When the page loads
            Then the submit button is visible and enabled
        `, () => {
            renderLogin();
            const btn = screen.getByRole("button", { name: /login/i });
            expect(btn).toBeDefined();
            expect((btn as HTMLButtonElement).disabled).toBe(false);
        });

        it(`
            Given the user navigates to /login
            When the page loads
            Then no error message is shown
        `, () => {
            renderLogin();
            expect(screen.queryByRole("alert")).toBeNull();
        });
    });

    describe("Scenario: User logs in successfully", () => {
        it(`
            Given the user enters valid credentials
            When the form is submitted
            Then loginRequest is called with email and password
        `, async () => {
            renderLogin();
            await fillAndSubmit("ana@test.com", "password123");

            await waitFor(() => {
                expect(mockLoginRequest).toHaveBeenCalledWith({
                    email: "ana@test.com",
                    password: "password123",
                });
            });
        });

        it(`
            Given loginRequest returns a token
            When the login succeeds
            Then setToken is called with the token
        `, async () => {
            renderLogin();
            await fillAndSubmit("ana@test.com", "password123");

            await waitFor(() => {
                expect(mockSetToken).toHaveBeenCalledWith("mock-token");
            });
        });

        it(`
            Given the token is saved
            When meRequest returns the user
            Then setUser is called with the user data
        `, async () => {
            renderLogin();
            await fillAndSubmit("ana@test.com", "password123");

            await waitFor(() => {
                expect(mockSetUser).toHaveBeenCalledWith(MOCK_USER);
            });
        });

        it(`
            Given login and profile fetch succeed
            When the form is submitted
            Then the user is redirected to /me
        `, async () => {
            renderLogin();
            await fillAndSubmit("ana@test.com", "password123");

            await waitFor(() => {
                expect(mockNavigate).toHaveBeenCalledWith("/me");
            });
        });

        it(`
            Given the form is submitted
            When the request is in progress
            Then the button shows "Logging in..." and is disabled
        `, async () => {
            mockLoginRequest.mockReturnValue(new Promise(() => {}));
            renderLogin();
            await fillAndSubmit("ana@test.com", "password123");

            await waitFor(() => {
                const btn = screen.getByRole("button", { name: /logging in/i });
                expect(btn).toBeDefined();
                expect((btn as HTMLButtonElement).disabled).toBe(true);
            });
        });
    });


    describe("Scenario: User enters wrong credentials", () => {
        it(`
            Given the API returns an error
            When the form is submitted
            Then the error message from the API is shown
        `, async () => {
            mockLoginRequest.mockRejectedValue(
                new Error("Credenciales incorrectas."),
            );
            renderLogin();
            await fillAndSubmit("wrong@test.com", "badpass");

            await waitFor(() => {
                expect(
                    screen.getByText("Credenciales incorrectas."),
                ).toBeDefined();
            });
        });

        it(`
            Given a non-Error is thrown
            When the form is submitted
            Then a fallback error message is shown
        `, async () => {
            mockLoginRequest.mockRejectedValue("unexpected");
            renderLogin();
            await fillAndSubmit("ana@test.com", "password123");

            await waitFor(() => {
                expect(screen.getByText("Login incorrecto")).toBeDefined();
            });
        });

        it(`
            Given login fails
            When the error is shown
            Then the submit button is re-enabled
        `, async () => {
            mockLoginRequest.mockRejectedValue(new Error("Error"));
            renderLogin();
            await fillAndSubmit("ana@test.com", "badpass");

            await waitFor(() => {
                const btn = screen.getByRole("button", { name: /^login$/i });
                expect((btn as HTMLButtonElement).disabled).toBe(false);
            });
        });

        it(`
            Given an error is shown
            When the user submits again successfully
            Then the error message disappears
        `, async () => {
            mockLoginRequest
                .mockRejectedValueOnce(new Error("Credenciales incorrectas."))
                .mockResolvedValueOnce("mock-token");

            renderLogin();
            await fillAndSubmit("ana@test.com", "badpass");
            await waitFor(() => screen.getByText("Credenciales incorrectas."));

            fireEvent.submit(screen.getByRole("button", { name: /^login$/i }));
            await waitFor(() => {
                expect(
                    screen.queryByText("Credenciales incorrectas."),
                ).toBeNull();
            });
        });
    });
});
