import { createContext, useEffect, useReducer } from "react";
import { useAuth } from "./AuthContext.tsx";
import { fetchWithAuth } from "../services/authService.ts";

type FavoritesState = {
    favorites: Set<string>;
    loading: boolean;
    error: string | null;
};
type FavoritesContextType = {
    favorites: Set<string>;
    loading: boolean;
    error: string | null;
    toggleFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    clearFavorites: () => void;
    loadFavorites: () => Promise<void>;
};
type Action =
    | { type: "LOAD_FAVORITES"; payload: string[] }
    | { type: "TOGGLE_FAVORITE"; payload: string }
    | { type: "CLEAR_FAVORITES" }
    | {
          type: "LOAD_FAVORITES_ERROR";
          payload: string;
      };

const initialState: FavoritesState = {
    favorites: new Set(),
    loading: true,
    error: null,
};

export function reducer(state: FavoritesState, action: Action): FavoritesState {
    switch (action.type) {
        case "LOAD_FAVORITES":
            return {
                ...state,
                favorites: new Set(action.payload),
                loading: false,
                error: null,
            };

        case "TOGGLE_FAVORITE": {
            const updated = new Set(state.favorites);

            if (updated.has(action.payload)) {
                updated.delete(action.payload);
            } else {
                updated.add(action.payload);
            }

            return {
                ...state,
                favorites: updated,
            };
        }

        case "CLEAR_FAVORITES":
            return {
                ...state,
                favorites: new Set(),
            };
        case "LOAD_FAVORITES_ERROR":
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
}

export const FavoritesContext = createContext<FavoritesContextType | null>(
    null,
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const { user, token } = useAuth();
    const [state, dispatch] = useReducer(reducer, initialState);

    const API_URL = "http://localhost:3001";

    async function loadFavorites() {
        if (!token) {
            return;
        }
        try {
            const res = await fetchWithAuth(`${API_URL}/favorites`, {});
            if (!res.ok) {
                throw new Error("Failed to fetch favorites");
            }
            const data = await res.json();
            if (!Array.isArray(data)) {
                console.error("Expected array but got:", data);
                dispatch({ type: "LOAD_FAVORITES", payload: [] });
                return;
            }
            const ids = data.map((f: any) => f.recipeId);

            dispatch({
                type: "LOAD_FAVORITES",
                payload: ids,
            });
        } catch (err) {
            console.error("Error loading favorites:", err);
            dispatch({
                type: "LOAD_FAVORITES_ERROR",
                payload: "Error loading favorite recipes",
            });
        }
    }

    async function toggleFavorite(recipeId: string) {
        dispatch({ type: "TOGGLE_FAVORITE", payload: recipeId });

        try {
            await fetchWithAuth(`${API_URL}/favorites/toggle`, {
                method: "POST",
                body: JSON.stringify({
                    recipeId,
                }),
            });
        } catch (err) {
            console.error("Error toggling favorite:", err);
        }
    }
    function isFavorite(id: string) {
        return state.favorites.has(id);
    }

    function clearFavorites() {
        dispatch({ type: "CLEAR_FAVORITES" });
    }

    useEffect(() => {
        if (user) {
            loadFavorites();
        } else {
            clearFavorites();
        }
    }, [user]);

    return (
        <FavoritesContext.Provider
            value={{
                favorites: state.favorites,
                loading: state.loading,
                error: state.error,
                toggleFavorite,
                isFavorite,
                clearFavorites,
                loadFavorites,
            }}>
            {children}
        </FavoritesContext.Provider>
    );
}
