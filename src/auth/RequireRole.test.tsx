// RequireRole.test.tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import RequireRole from "./RequireRole";
import { useAuth } from "../contexts/AuthContext";
import { vi, describe, it, expect } from "vitest";

vi.mock("../contexts/AuthContext"); // Mockeamos el hook de auth

describe("RequireRole Component", () => {
    it("redirige a /me si el usuario no tiene el rol permitido", () => {
        // Simulamos usuario con rol 'user'
        (useAuth as any).mockReturnValue({
            user: { role: "user" },
            token: "valid-token",
            loadingSession: false,
        });

        render(
            <MemoryRouter initialEntries={["/admin"]}>
                <Routes>
                    <Route
                        path="/admin"
                        element={
                            <RequireRole allowedRoles={["admin"]}>
                                <h1>Panel Admin</h1>
                            </RequireRole>
                        }
                    />
                    <Route path="/me" element={<h1>Página Perfil</h1>} />
                </Routes>
            </MemoryRouter>,
        );

        // No debe ver el panel admin, debe haber sido redirigido a /me
        expect(screen.queryByText("Panel Admin")).not.toBeInTheDocument();
        expect(screen.getByText("Página Perfil")).toBeInTheDocument();
    });
});
