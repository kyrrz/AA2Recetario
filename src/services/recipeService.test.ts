import { describe, it, expect, vi, beforeEach } from "vitest";
import {
    getRecipes,
    getRecipe,
    createRecipe,
    updateRecipe,
    deleteRecipe,
} from "./recipeService";
import { fetchWithAuth } from "./authService";

vi.mock("./authService", () => ({
    fetchWithAuth: vi.fn(),
}));

const mockedFetchWithAuth = vi.mocked(fetchWithAuth);

const mockFetch = (status: number, body?: any) =>
    vi.fn().mockResolvedValue({
        ok: status >= 200 && status < 300,
        status,
        json: async () => body,
    });

const API_URL = "http://localhost:3001";

const MOCK_RECIPE = { id: "1", title: "Paella", cookTime: 45 };

describe("recipeService", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });


    it("getRecipes returns data", async () => {
        const fetch = mockFetch(200, [MOCK_RECIPE]);
        vi.stubGlobal("fetch", fetch);

        const result = await getRecipes();

        expect(fetch).toHaveBeenCalledWith(`${API_URL}/recipes`);
        expect(result).toEqual([MOCK_RECIPE]);
    });

    it("getRecipes throws on error", async () => {
        const fetch = mockFetch(500);
        vi.stubGlobal("fetch", fetch);

        await expect(getRecipes()).rejects.toThrow("Failed to fetch recipes");
    });


    it("getRecipe returns recipe", async () => {
        const fetch = mockFetch(200, MOCK_RECIPE);
        vi.stubGlobal("fetch", fetch);

        const result = await getRecipe("1");

        expect(fetch).toHaveBeenCalledWith(`${API_URL}/recipes/1`);

        expect(result).toEqual(MOCK_RECIPE);
    });

    it("getRecipe throws when not found", async () => {
        const fetch = mockFetch(404);
        vi.stubGlobal("fetch", fetch);

        await expect(getRecipe("999")).rejects.toThrow("Recipe not found");
    });


    it("createRecipe uses fetchWithAuth", async () => {
        mockedFetchWithAuth.mockResolvedValue({
            ok: true,
            json: async () => MOCK_RECIPE,
        } as any);

        const input = { title: "Paella", cookTime: 45 };

        const result = await createRecipe(input);

        expect(mockedFetchWithAuth).toHaveBeenCalledWith(`${API_URL}/recipes`, {
            method: "POST",
            body: JSON.stringify(input),
        });

        expect(result).toEqual(MOCK_RECIPE);
    });

    it("createRecipe throws on error", async () => {
        mockedFetchWithAuth.mockResolvedValue({
            ok: false,
            json: async () => ({}),
        } as any);

        await expect(createRecipe({ title: "x", cookTime: 1 })).rejects.toThrow(
            "Failed creating recipe",
        );
    });


    it("updateRecipe works", async () => {
        mockedFetchWithAuth.mockResolvedValue({
            ok: true,
            json: async () => MOCK_RECIPE,
        } as any);

        const patch = { title: "New" };

        const result = await updateRecipe("1", patch);

        expect(mockedFetchWithAuth).toHaveBeenCalledWith(
            `${API_URL}/recipes/1`,
            {
                method: "PATCH",
                body: JSON.stringify(patch),
            },
        );

        expect(result).toEqual(MOCK_RECIPE);
    });

    it("deleteRecipe works", async () => {
        mockedFetchWithAuth.mockResolvedValue({
            ok: true,
            json: async () => undefined,
        } as any);

        const result = await deleteRecipe("1");

        expect(mockedFetchWithAuth).toHaveBeenCalledWith(
            `${API_URL}/recipes/1`,
            {
                method: "DELETE",
            },
        );

        expect(result).toBeUndefined();
    });
});
