// src/contexts/AuthContext.test.tsx
import { render, screen } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";
import { vi, describe, it, expect } from "vitest";
import { BrowserRouter } from "react-router-dom";
import * as authApi from "../auth/authApi";

const TestComponent = () => {
    const { loadingSession } = useAuth();
    return (
        <div data-testid="status">{loadingSession ? "Cargando" : "Listo"}</div>
    );
};

describe("AuthContext", () => {
    it("debe proveer el estado inicial de carga", async () => {
        let resolvePromise: any;
        const delayedPromise = new Promise((resolve) => {
            resolvePromise = resolve;
        });
        vi.spyOn(authApi, "meRequest").mockReturnValue(delayedPromise as any);
        vi.spyOn(authApi, "getToken").mockReturnValue("fake-token");

        render(
            <BrowserRouter>
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            </BrowserRouter>,
        );

        expect(screen.getByTestId("status")).toHaveTextContent("Cargando");
        resolvePromise({ id: "1", username: "Test" });
        expect(await screen.findByText("Listo")).toBeInTheDocument();
    });
    it("debe ejecutar el logout cuando se recibe el evento 'session-expired'", () => {
        render(
            <BrowserRouter>
                <AuthProvider>
                    <TestComponent />
                </AuthProvider>
            </BrowserRouter>,
        );

        window.dispatchEvent(new Event("session-expired"));
        expect(localStorage.getItem("auth_token")).toBeNull();
    });
});
