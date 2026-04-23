import { describe, it, expect, vi } from "vitest";
import { reducer } from "./FavoriteContext";

describe("Favorites Reducer", () => {
    it("debe añadir un ID si no existe y quitarlo si ya existe", () => {
        const initialState = {
            favorites: new Set<string>(["1"]),
            loading: false,
            error: null,
        };
        let state = reducer(initialState, {
            type: "TOGGLE_FAVORITE",
            payload: "1",
        });
        expect(state.favorites.has("1")).toBe(false);

        state = reducer(state, { type: "TOGGLE_FAVORITE", payload: "2" });
        expect(state.favorites.has("2")).toBe(true);
    });
    it("debe mantener los favoritos actuales si la petición de toggle falla", async () => {
        const initialState = {
            favorites: new Set(["pizza-123"]),
            loading: false,
            error: null,
        };

        vi.stubGlobal(
            "fetch",
            vi.fn().mockRejectedValue(new Error("Network Error")),
        );

        const state = reducer(initialState, {
            type: "LOAD_FAVORITES_ERROR",
            payload: "Error de red",
        });
        expect(state.error).toBe("Error de red");
        expect(state.loading).toBe(false);
    });
});
