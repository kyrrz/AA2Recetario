import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { loginRequest, meRequest } from "./authApi";

describe("authApi", () => {
    beforeEach(() => {
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("loginRequest debe extraer el token correctamente", async () => {
        (fetch as any).mockResolvedValue({
            ok: true,
            json: () => Promise.resolve({ access_token: "fake-token-123" }),
        });

        const token = await loginRequest({
            email: "test@test.com",
            password: "123",
        });

        expect(token).toBe("fake-token-123");
        expect(fetch).toHaveBeenCalledWith(
            expect.stringContaining("/auth/login"),
            expect.any(Object),
        );
    });

    it("meRequest debe lanzar error si el backend devuelve respuesta vacía", async () => {
        (fetch as any).mockResolvedValue({
            ok: true,
            text: () => Promise.resolve(""),
        });

        await expect(meRequest("some-token")).rejects.toThrow(
            "Backend devolvio respuesta vacia",
        );
    });
    it("loginRequest debe lanzar error si las credenciales son incorrectas (401)", async () => {
        (fetch as any).mockResolvedValue({
            ok: false,
            status: 401,
        });

        await expect(
            loginRequest({ email: "error@test.com", password: "123" }),
        ).rejects.toThrow("Credenciales incorrectas.");
    });

    it("meRequest debe lanzar error si el token es inválido o ha caducado", async () => {
        (fetch as any).mockResolvedValue({
            ok: false,
            status: 401,
        });

        await expect(meRequest("token-caducado")).rejects.toThrow(
            "Token invalido o caducado.",
        );
    });
});
