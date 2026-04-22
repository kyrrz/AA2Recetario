import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
    getAllUsers,
    getUserById,
    updateUser,
    changeUserRole,
} from "./userService";

const API_URL = "http://localhost:3001";
const MOCK_TOKEN = "test-jwt-token";
const MOCK_USER = {
    id: "1",
    username: "ana",
    email: "ana@test.com",
    role: "user",
};

function mockFetch(status: number, body?: unknown) {
    return vi.fn().mockResolvedValue({
        ok: status >= 200 && status < 300,
        status,
        json: () => Promise.resolve(body),
    });
}


describe("userService", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", mockFetch(200, []));
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    describe("getAllUsers", () => {
        it("calls the correct endpoint", async () => {
            const fetch = mockFetch(200, [MOCK_USER]);
            vi.stubGlobal("fetch", fetch);

            await getAllUsers(MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                `${API_URL}/users`,
                expect.any(Object),
            );
        });

        it("sends the Authorization header", async () => {
            const fetch = mockFetch(200, [MOCK_USER]);
            vi.stubGlobal("fetch", fetch);

            await getAllUsers(MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        Authorization: `Bearer ${MOCK_TOKEN}`,
                    }),
                }),
            );
        });

        it("returns the list of users on success", async () => {
            vi.stubGlobal("fetch", mockFetch(200, [MOCK_USER]));

            const result = await getAllUsers(MOCK_TOKEN);

            expect(result).toEqual([MOCK_USER]);
        });

        it("throws when response is not ok", async () => {
            vi.stubGlobal("fetch", mockFetch(403));

            await expect(getAllUsers(MOCK_TOKEN)).rejects.toThrow(
                "Failed to fetch users",
            );
        });
    });

    describe("getUserById", () => {
        it("calls the correct endpoint with the id", async () => {
            const fetch = mockFetch(200, MOCK_USER);
            vi.stubGlobal("fetch", fetch);

            await getUserById("1", MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                `${API_URL}/users/1`,
                expect.any(Object),
            );
        });

        it("sends the Authorization header", async () => {
            const fetch = mockFetch(200, MOCK_USER);
            vi.stubGlobal("fetch", fetch);

            await getUserById("1", MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        Authorization: `Bearer ${MOCK_TOKEN}`,
                    }),
                }),
            );
        });

        it("returns the user on success", async () => {
            vi.stubGlobal("fetch", mockFetch(200, MOCK_USER));

            const result = await getUserById("1", MOCK_TOKEN);

            expect(result).toEqual(MOCK_USER);
        });

        it("throws when user is not found", async () => {
            vi.stubGlobal("fetch", mockFetch(404));

            await expect(getUserById("999", MOCK_TOKEN)).rejects.toThrow(
                "User not found",
            );
        });
    });

    describe("updateUser", () => {
        const PATCH_INPUT = { username: "ana_updated" };
        const UPDATED_USER = { ...MOCK_USER, username: "ana_updated" };

        it("calls the correct endpoint with PATCH", async () => {
            const fetch = mockFetch(200, UPDATED_USER);
            vi.stubGlobal("fetch", fetch);

            await updateUser("1", PATCH_INPUT, MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                `${API_URL}/users/1`,
                expect.objectContaining({ method: "PATCH" }),
            );
        });

        it("sends the Authorization header", async () => {
            const fetch = mockFetch(200, UPDATED_USER);
            vi.stubGlobal("fetch", fetch);

            await updateUser("1", PATCH_INPUT, MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        Authorization: `Bearer ${MOCK_TOKEN}`,
                    }),
                }),
            );
        });

        it("sends Content-Type application/json", async () => {
            const fetch = mockFetch(200, UPDATED_USER);
            vi.stubGlobal("fetch", fetch);

            await updateUser("1", PATCH_INPUT, MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        "Content-Type": "application/json",
                    }),
                }),
            );
        });

        it("sends the data serialized as JSON in the body", async () => {
            const fetch = mockFetch(200, UPDATED_USER);
            vi.stubGlobal("fetch", fetch);

            await updateUser("1", PATCH_INPUT, MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    body: JSON.stringify(PATCH_INPUT),
                }),
            );
        });

        it("returns the updated user on success", async () => {
            vi.stubGlobal("fetch", mockFetch(200, UPDATED_USER));

            const result = await updateUser("1", PATCH_INPUT, MOCK_TOKEN);

            expect(result).toEqual(UPDATED_USER);
        });

        it("throws when update fails", async () => {
            vi.stubGlobal("fetch", mockFetch(403));

            await expect(
                updateUser("1", PATCH_INPUT, MOCK_TOKEN),
            ).rejects.toThrow("Failed updating user");
        });
    });

    describe("changeUserRole", () => {
        it("calls the correct endpoint with PATCH", async () => {
            const fetch = mockFetch(200, { ...MOCK_USER, role: "admin" });
            vi.stubGlobal("fetch", fetch);

            await changeUserRole("1", "admin", MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                `${API_URL}/users/1`,
                expect.objectContaining({ method: "PATCH" }),
            );
        });

        it("sends only the role field in the body", async () => {
            const fetch = mockFetch(200, { ...MOCK_USER, role: "admin" });
            vi.stubGlobal("fetch", fetch);

            await changeUserRole("1", "admin", MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    body: JSON.stringify({ role: "admin" }),
                }),
            );
        });

        it("sends the Authorization header", async () => {
            const fetch = mockFetch(200, { ...MOCK_USER, role: "admin" });
            vi.stubGlobal("fetch", fetch);

            await changeUserRole("1", "admin", MOCK_TOKEN);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        Authorization: `Bearer ${MOCK_TOKEN}`,
                    }),
                }),
            );
        });

        it("returns the user with the updated role", async () => {
            const updated = { ...MOCK_USER, role: "admin" };
            vi.stubGlobal("fetch", mockFetch(200, updated));

            const result = await changeUserRole("1", "admin", MOCK_TOKEN);

            expect(result).toEqual(updated);
        });

        it("throws when role change fails", async () => {
            vi.stubGlobal("fetch", mockFetch(403));

            await expect(
                changeUserRole("1", "admin", MOCK_TOKEN),
            ).rejects.toThrow("Failed updating user");
        });
    });
});
