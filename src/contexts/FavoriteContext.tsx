import { createContext, useContext, useEffect, useReducer } from "react";
import { useAuth } from "./AuthContext";

type FavoritesState = {
    favorites: Set<string>;
    loading: boolean;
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

type FavoritesContextType = {
    favorites: Set<string>;
    loading: boolean;
    toggleFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    clearFavorites: () => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();

    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        if (!user) return;

        const stored = localStorage.getItem(`favorites_${user.id}`);
        const parsed: string[] = stored ? JSON.parse(stored) : [];

        dispatch({ type: "LOAD_FAVORITES", payload: parsed });
    }, [user]);

    useEffect(() => {
        if (!user) return;

        localStorage.setItem(
            `favorites_${user.id}`,
            JSON.stringify(Array.from(state.favorites)),
        );
    }, [state.favorites, user]);

    function toggleFavorite(id: string) {
        dispatch({ type: "TOGGLE_FAVORITE", payload: id });
    }

    function isFavorite(id: string) {
        return state.favorites.has(id);
    }

    function clearFavorites() {
        dispatch({ type: "CLEAR_FAVORITES" });
    }

    return (
        <FavoritesContext.Provider
            value={{
                favorites: state.favorites,
                loading: state.loading,
                toggleFavorite,
                isFavorite,
                clearFavorites,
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
