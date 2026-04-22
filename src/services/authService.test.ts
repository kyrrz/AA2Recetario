import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchWithAuth } from "./authService";

describe("fetchWithAuth", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    it("adds Authorization header with token", async () => {
        localStorage.setItem("auth_token", "123");

        const fetchMock = vi.fn().mockResolvedValue({
            status: 200,
            json: async () => ({}),
        });

        vi.stubGlobal("fetch", fetchMock);

        await fetchWithAuth("http://test.com");

        expect(fetchMock).toHaveBeenCalledWith(
            "http://test.com",
            expect.objectContaining({
                headers: expect.objectContaining({
                    Authorization: "Bearer 123",
                }),
            }),
        );
    });

    it("dispatches session-expired on 401", async () => {
        const eventSpy = vi.fn();
        window.addEventListener("session-expired", eventSpy);

        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                status: 401,
            }),
        );

        localStorage.setItem("auth_token", "123");

        await expect(fetchWithAuth("http://test.com")).rejects.toThrow(
            "Session expired",
        );

        expect(eventSpy).toHaveBeenCalled();
    });

    it("throws error on 401", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                status: 401,
            }),
        );

        await expect(fetchWithAuth("http://test.com")).rejects.toThrow(
            "Session expired",
        );
    });
});
