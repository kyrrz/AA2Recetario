/**
 * Feature: Register Page
 *
 * As a new user
 * I want to create an account
 * So that I can save favorites and access personalized features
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
import Register from "./Register";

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

const mockRegisterRequest = vi.fn();
vi.mock("../auth/authApi", () => ({
    registerRequest: (...args: unknown[]) => mockRegisterRequest(...args),
}));

vi.stubGlobal("alert", vi.fn());

function renderRegister() {
    return render(
        <MemoryRouter>
            <Register />
        </MemoryRouter>,
    );
}

async function fillForm({
    username = "ana",
    email = "ana@test.com",
    password = "password123",
    confirmPassword = "password123",
} = {}) {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Username"), username);
    await user.type(screen.getByPlaceholderText("Email"), email);
    await user.type(screen.getByPlaceholderText("Password"), password);
    await user.type(
        screen.getByPlaceholderText("Confirm Password"),
        confirmPassword,
    );
}
describe("Feature: Register Page", () => {
    beforeEach(() => {
        mockRegisterRequest.mockResolvedValue(undefined);
    });

    afterEach(() => {
        vi.clearAllMocks();
        cleanup();
    });

    describe("Scenario: User visits the register page", () => {
        it(`
            Given the user navigates to /register
            When the page loads
            Then the Register heading is visible
        `, () => {
            renderRegister();
            expect(
                screen.getByRole("heading", { name: /register/i }),
            ).toBeDefined();
        });

        it(`
            Given the user navigates to /register
            When the page loads
            Then all four input fields are visible
        `, () => {
            renderRegister();
            expect(screen.getByPlaceholderText("Username")).toBeDefined();
            expect(screen.getByPlaceholderText("Email")).toBeDefined();
            expect(screen.getByPlaceholderText("Password")).toBeDefined();
            expect(
                screen.getByPlaceholderText("Confirm Password"),
            ).toBeDefined();
        });

        it(`
            Given the user navigates to /register
            When the page loads
            Then the submit button is disabled while the form is empty
        `, () => {
            renderRegister();
            const btn = screen.getByRole("button", { name: /register/i });
            expect((btn as HTMLButtonElement).disabled).toBe(true);
        });

        it(`
            Given the user navigates to /register
            When the page loads
            Then no error message is shown
        `, () => {
            renderRegister();
            expect(screen.queryByText(/do not match/i)).toBeNull();
        });
    });
    describe("Scenario: User fills in the form", () => {
        it(`
            Given all fields are filled with matching passwords
            When the user completes the form
            Then the submit button becomes enabled
        `, async () => {
            renderRegister();
            await fillForm();

            const btn = screen.getByRole("button", { name: /register/i });
            expect((btn as HTMLButtonElement).disabled).toBe(false);
        });

        it(`
            Given the user fills all fields
            When the passwords do not match
            Then the submit button stays disabled
        `, async () => {
            renderRegister();
            await fillForm({
                password: "abc123",
                confirmPassword: "different",
            });

            const btn = screen.getByRole("button", { name: /register/i });
            expect((btn as HTMLButtonElement).disabled).toBe(true);
        });

        it(`
            Given the user fills passwords correctly
            When the email field is empty
            Then the submit button stays disabled
        `, async () => {
            renderRegister();

            await fillForm({ email: " " });

            const btn = screen.getByRole("button", { name: /register/i });
            expect((btn as HTMLButtonElement).disabled).toBe(true);
        });
    });

    describe("Scenario: User submits with mismatched passwords", () => {
        it(`
            Given the user types different passwords
            When the form is submitted
            Then an error "Passwords do not match" is shown
        `, async () => {
            renderRegister();
            await fillForm({ password: "abc123", confirmPassword: "xyz789" });

        
            fireEvent.submit(
                screen.getByPlaceholderText("Username").closest("form")!,
            );

            await waitFor(() => {
                expect(
                    screen.getByText("Passwords do not match"),
                ).toBeDefined();
            });
        });

        it(`
            Given passwords do not match
            When the form is submitted
            Then registerRequest is NOT called
        `, async () => {
            renderRegister();
            await fillForm({ password: "abc123", confirmPassword: "xyz789" });
            fireEvent.submit(
                screen.getByPlaceholderText("Username").closest("form")!,
            );

            expect(mockRegisterRequest).not.toHaveBeenCalled();
        });
    });

    describe("Scenario: User registers successfully", () => {
        it(`
            Given all fields are valid and passwords match
            When the form is submitted
            Then registerRequest is called with the correct payload
        `, async () => {
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => {
                expect(mockRegisterRequest).toHaveBeenCalledWith({
                    email: "ana@test.com",
                    username: "ana",
                    password: "password123",
                });
            });
        });

        it(`
            Given registration succeeds
            When the request completes
            Then the user is redirected to /login
        `, async () => {
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => {
                expect(mockNavigate).toHaveBeenCalledWith("/login");
            });
        });

        it(`
            Given the form is submitted
            When the request is in progress
            Then the button shows "Creating account..." and is disabled
        `, async () => {
            mockRegisterRequest.mockReturnValue(new Promise(() => {}));
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => {
                const btn = screen.getByRole("button", {
                    name: /creating account/i,
                });
                expect((btn as HTMLButtonElement).disabled).toBe(true);
            });
        });
    });

    describe("Scenario: Registration fails due to API error", () => {
        it(`
            Given the API returns an error
            When the form is submitted
            Then the error message from the API is shown
        `, async () => {
            mockRegisterRequest.mockRejectedValue(
                new Error("Email already in use"),
            );
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => {
                expect(screen.getByText("Email already in use")).toBeDefined();
            });
        });

        it(`
            Given a non-Error is thrown
            When the form is submitted
            Then a fallback error message is shown
        `, async () => {
            mockRegisterRequest.mockRejectedValue("unexpected");
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => {
                expect(screen.getByText("Error al registrar")).toBeDefined();
            });
        });

        it(`
            Given registration fails
            When the error is shown
            Then the submit button is re-enabled
        `, async () => {
            mockRegisterRequest.mockRejectedValue(new Error("Error"));
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => {
                const btn = screen.getByRole("button", { name: /^register$/i });
                expect((btn as HTMLButtonElement).disabled).toBe(false);
            });
        });

        it(`
            Given an API error is shown
            When the user does not navigate away
            Then the form inputs still have their values
        `, async () => {
            mockRegisterRequest.mockRejectedValue(new Error("Error"));
            renderRegister();
            await fillForm();
            fireEvent.submit(screen.getByRole("button", { name: /register/i }));

            await waitFor(() => screen.getByText("Error"));

            expect(
                (screen.getByPlaceholderText("Email") as HTMLInputElement)
                    .value,
            ).toBe("ana@test.com");
            expect(
                (screen.getByPlaceholderText("Username") as HTMLInputElement)
                    .value,
            ).toBe("ana");
        });
    });
});
