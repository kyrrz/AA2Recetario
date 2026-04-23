// src/auth/RequireAuth.test.tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { vi, describe, it, expect } from "vitest";
import RequireAuth from "./RequireAuth";
import * as AuthContext from "../contexts/AuthContext";

vi.mock("../contexts/AuthContext", () => ({
    useAuth: vi.fn(),
}));

describe("RequireAuth", () => {
    it("redirige al login si no hay token", async () => {
        (AuthContext.useAuth as any).mockReturnValue({
            token: null,
            loadingSession: false,
        });

        render(
            <MemoryRouter initialEntries={["/private"]}>
                <Routes>
                    <Route
                        path="/login"
                        element={<div data-testid="login-page">Login</div>}
                    />
                    <Route
                        path="/private"
                        element={
                            <RequireAuth>
                                <div>Privado</div>
                            </RequireAuth>
                        }
                    />
                </Routes>
            </MemoryRouter>,
        );

        expect(screen.getByTestId("login-page")).toBeInTheDocument();
    });
});
