import { createContext, useContext, useEffect, useReducer } from "react";
import { useAuth } from "./AuthContext";

type FavoritesState = {
    favorites: Set<string>;
    loading: boolean;
};
type FavoritesContextType = {
    favorites: Set<string>;
    loading: boolean;
    toggleFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    clearFavorites: () => void;
    loadFavorites: () => Promise<void>;
};
type Action =
    | { type: "LOAD_FAVORITES"; payload: string[] }
    | { type: "TOGGLE_FAVORITE"; payload: string }
    | { type: "CLEAR_FAVORITES" };

const initialState: FavoritesState = {
    favorites: new Set(),
    loading: true,
};

function reducer(state: FavoritesState, action: Action): FavoritesState {
    switch (action.type) {
        case "LOAD_FAVORITES":
            return {
                ...state,
                favorites: new Set(action.payload),
                loading: false,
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

        default:
            return state;
    }
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const { user, token } = useAuth();
    const [state, dispatch] = useReducer(reducer, initialState);

    const API_URL = "http://localhost:3001";

    async function loadFavorites() {
        try {
            const res = await fetch(`${API_URL}/favorites`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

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
                type: "LOAD_FAVORITES",
                payload: [],
            });
        }
    }

    async function toggleFavorite(recipeId: string) {
        dispatch({ type: "TOGGLE_FAVORITE", payload: recipeId });

        try {
            await fetch(`${API_URL}/favorites/toggle`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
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
        if (!user) return;

        loadFavorites();
    }, [user]);

    return (
        <FavoritesContext.Provider
            value={{
                favorites: state.favorites,
                loading: state.loading,
                toggleFavorite,
                isFavorite,
                clearFavorites,
                loadFavorites, // 👈 IMPORTANTE (lo exponemos)
            }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);

    if (!context) {
        throw new Error("useFavorites must be used within FavoritesProvider");
    }

    return context;
}
