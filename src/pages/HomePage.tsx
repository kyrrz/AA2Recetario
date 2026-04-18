import { useState, useEffect, useReducer } from "react";
import { Search, Flame, Heart, Clock } from "lucide-react";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import Description from "../components/Description";
import Title from "../components/Title";
import type { Recipe } from "../types/recipe";
import {
    searchRecipes,
    getTrendingRecipes,
} from "../services/spoonacularService";
import { useAuth } from "../contexts/AuthContext";

const TAGS = [
    "All",
    "Easy",
    "Medium",
    "Hard",
    "Vegetarian",
    "Vegan",
    "Gluten-Free",
];
type State = {
    searchQuery: string;
    selectedTag: string;
    order: "none" | "asc" | "desc";
};

type Action =
    | { type: "SET_SEARCH"; payload: string }
    | { type: "SET_TAG"; payload: string }
    | { type: "SET_ORDER"; payload: State["order"] }
    | { type: "RESET_FILTERS" };

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "SET_SEARCH":
            return { ...state, searchQuery: action.payload };

        case "SET_TAG":
            return { ...state, selectedTag: action.payload };

        case "SET_ORDER":
            return { ...state, order: action.payload };

        case "RESET_FILTERS":
            return {
                searchQuery: "",
                selectedTag: "All",
                order: "none",
            };

        default:
            return state;
    }
}
export default function Home() {
    const [state, dispatch] = useReducer(reducer, {
        searchQuery: "",
        selectedTag: "All",
        order: "none",
    });
    const { searchQuery, selectedTag, order } = state;
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    const { user } = useAuth();

    useEffect(() => {
        const updateFavorites = () => {
            if (!user) return;

            const stored = localStorage.getItem(`favorites_${user.id}`);
            const ids: string[] = stored ? JSON.parse(stored) : [];

            setFavorites(new Set(ids));
        };
        updateFavorites();
        window.addEventListener("favoritesUpdated", updateFavorites);

        return () =>
            window.removeEventListener("favoritesUpdated", updateFavorites);
    }, [user]);

    useEffect(() => {
        const fetchRecipes = async () => {
            setLoading(true);
            setError(null);
            try {
                let results: Recipe[];
                if (searchQuery.trim()) {
                    results = await searchRecipes(searchQuery);
                } else {
                    results = await getTrendingRecipes();
                }
                setRecipes(results);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to fetch recipes",
                );
                setRecipes([]);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchRecipes, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const filteredRecipes = recipes.filter((recipe) => {
        const matchesTag =
            selectedTag === "All" ||
            recipe.tags.includes(selectedTag) ||
            recipe.difficulty === selectedTag;
        return matchesTag;
    });

    const sortedRecipes = [...filteredRecipes];

    if (order !== "none") {
        sortedRecipes.sort((a, b) => {
            return order === "asc" ? a.rating - b.rating : b.rating - a.rating;
        });
    }

    return (
        <Layout>
            <div
                style={{
                    maxWidth: "80rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    paddingTop: "2rem",
                    paddingBottom: "3rem",
                }}>
                {/* Hero Section */}
                <div style={{ marginBottom: "3rem" }}>
                    <Title title="Discover Amazing Recipes" />
                    <Description
                        description="Explore our collection of delicious recipes from around
                        the world. Find your next favorite meal in seconds."
                    />

                    {/* Search Bar */}
                    <div
                        style={{
                            position: "relative",
                            maxWidth: "42rem",
                            marginLeft: "auto",
                            marginRight: "auto",
                            marginBottom: "2rem",
                        }}>
                        <Search
                            style={{
                                position: "absolute",
                                left: "1rem",
                                top: "0.875rem",
                                color: "var(--muted-fg)",
                                pointerEvents: "none",
                            }}
                            size={20}
                        />
                        <input
                            type="text"
                            placeholder="Search recipes by name or ingredients..."
                            value={searchQuery}
                            onChange={(e) =>
                                dispatch({
                                    type: "SET_SEARCH",
                                    payload: e.target.value,
                                })
                            }
                            style={{
                                width: "100%",
                                paddingLeft: "2.5rem",
                                paddingRight: "1rem",
                                paddingTop: "0.75rem",
                                paddingBottom: "0.75rem",
                                borderRadius: "var(--radius)",
                                border: "1px solid var(--border)",
                                backgroundColor: "var(--card)",
                                color: "var(--fg)",
                                fontSize: "1rem",
                            }}
                        />
                    </div>

                    {/* Tag Filter */}
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            gap: "0.75rem",
                            marginBottom: "2rem",
                        }}>
                        {TAGS.map((tag) => (
                            <button
                                key={tag}
                                onClick={() =>
                                    dispatch({
                                        type: "SET_TAG",
                                        payload: tag,
                                    })
                                }
                                style={{
                                    padding: "0.5rem 1rem",
                                    borderRadius: "9999px",
                                    fontWeight: "500",
                                    transition: "all 0.2s ease",
                                    border: "none",
                                    cursor: "pointer",
                                    backgroundColor:
                                        selectedTag === tag
                                            ? "var(--primary)"
                                            : "rgba(82, 183, 136, 0.2)",
                                    color:
                                        selectedTag === tag
                                            ? "white"
                                            : "var(--fg)",
                                    boxShadow:
                                        selectedTag === tag
                                            ? "0 4px 6px rgba(0, 0, 0, 0.1)"
                                            : "none",
                                }}>
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Rating Sort */}
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "0.75rem",
                    }}>
                    <button
                        onClick={() =>
                            dispatch({ type: "SET_ORDER", payload: "desc" })
                        }
                        style={{
                            padding: "0.5rem 1rem",
                            borderRadius: "9999px",
                            fontWeight: "500",
                            transition: "all 0.2s ease",
                            border: "none",
                            cursor: "pointer",
                            backgroundColor:
                                order === "desc"
                                    ? "var(--primary)"
                                    : "rgba(82, 183, 136, 0.2)",
                            color: order === "desc" ? "white" : "var(--fg)",
                            boxShadow:
                                order === "desc"
                                    ? "0 4px 6px rgba(0, 0, 0, 0.1)"
                                    : "none",
                        }}>
                        ⭐ Highest Rating
                    </button>
                    <button
                        onClick={() =>
                            dispatch({ type: "SET_ORDER", payload: "asc" })
                        }
                        style={{
                            padding: "0.5rem 1rem",
                            borderRadius: "9999px",
                            fontWeight: "500",
                            transition: "all 0.2s ease",
                            border: "none",
                            cursor: "pointer",
                            backgroundColor:
                                order === "asc"
                                    ? "var(--primary)"
                                    : "rgba(82, 183, 136, 0.2)",
                            color: order === "asc" ? "white" : "var(--fg)",
                            boxShadow:
                                order === "asc"
                                    ? "0 4px 6px rgba(0, 0, 0, 0.1)"
                                    : "none",
                        }}>
                        ⭐ Lowest Rating
                    </button>
                    {order !== "none" && (
                        <button
                            onClick={() =>
                                dispatch({ type: "SET_ORDER", payload: "none" })
                            }
                            style={{
                                padding: "0.5rem 1rem",
                                borderRadius: "9999px",
                                fontWeight: "500",
                                transition: "all 0.2s ease",
                                border: "none",
                                cursor: "pointer",
                                backgroundColor: "rgba(82, 183, 136, 0.2)",
                                color: "var(--fg)",
                            }}>
                            ✕ Clear Sort
                        </button>
                    )}
                </div>
            </div>

            {/* Stats */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1rem",
                    marginBottom: "3rem",
                }}>
                <div
                    style={{
                        backgroundColor: "var(--card)",
                        borderRadius: "var(--radius)",
                        padding: "1.5rem",
                        border: "1px solid var(--border)",
                        textAlign: "center",
                    }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "3rem",
                            height: "3rem",
                            backgroundColor: "rgba(255, 140, 66, 0.1)",
                            borderRadius: "calc(var(--radius) - 0.25rem)",
                            marginLeft: "auto",
                            marginRight: "auto",
                            marginBottom: "0.75rem",
                        }}>
                        <Flame color="var(--primary)" size={24} />
                    </div>
                    <p
                        style={{
                            fontSize: "1.875rem",
                            fontWeight: "bold",
                            color: "var(--fg)",
                        }}>
                        {filteredRecipes.length}
                    </p>
                    <p
                        style={{
                            fontSize: "0.875rem",
                            color: "var(--muted-fg)",
                            marginTop: "0.25rem",
                        }}>
                        Recipes Found
                    </p>
                </div>

                <div
                    style={{
                        backgroundColor: "var(--card)",
                        borderRadius: "var(--radius)",
                        padding: "1.5rem",
                        border: "1px solid var(--border)",
                        textAlign: "center",
                    }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "3rem",
                            height: "3rem",
                            backgroundColor: "rgba(82, 183, 136, 0.1)",
                            borderRadius: "calc(var(--radius) - 0.25rem)",
                            marginLeft: "auto",
                            marginRight: "auto",
                            marginBottom: "0.75rem",
                        }}>
                        <Heart color="var(--secondary)" size={24} />
                    </div>
                    <p
                        style={{
                            fontSize: "1.875rem",
                            fontWeight: "bold",
                            color: "var(--fg)",
                        }}>
                        {favorites.size}
                    </p>
                    <p
                        style={{
                            fontSize: "0.875rem",
                            color: "var(--muted-fg)",
                            marginTop: "0.25rem",
                        }}>
                        Saved Favorites
                    </p>
                </div>

                <div
                    style={{
                        backgroundColor: "var(--card)",
                        borderRadius: "var(--radius)",
                        padding: "1.5rem",
                        border: "1px solid var(--border)",
                        textAlign: "center",
                    }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "3rem",
                            height: "3rem",
                            backgroundColor: "rgba(255, 157, 77, 0.1)",
                            borderRadius: "calc(var(--radius) - 0.25rem)",
                            marginLeft: "auto",
                            marginRight: "auto",
                            marginBottom: "0.75rem",
                        }}>
                        <Clock color="var(--accent)" size={24} />
                    </div>
                    <p
                        style={{
                            fontSize: "1.875rem",
                            fontWeight: "bold",
                            color: "var(--fg)",
                        }}>
                        {Math.round(
                            filteredRecipes.reduce(
                                (sum, r) => sum + r.cookTime,
                                0,
                            ) / (filteredRecipes.length || 1),
                        )}
                        m
                    </p>
                    <p
                        style={{
                            fontSize: "0.875rem",
                            color: "var(--muted-fg)",
                            marginTop: "0.25rem",
                        }}>
                        Avg. Cook Time
                    </p>
                </div>
            </div>

            {/* Recipe Grid */}
            {error ? (
                <div
                    style={{
                        textAlign: "center",
                        paddingTop: "4rem",
                        paddingBottom: "4rem",
                    }}>
                    <div
                        style={{
                            fontSize: "3.5rem",
                            marginBottom: "1rem",
                        }}>
                        ⚠️
                    </div>
                    <h3
                        style={{
                            fontSize: "1.875rem",
                            fontWeight: "bold",
                            color: "var(--destructive)",
                            marginBottom: "0.5rem",
                        }}>
                        Oops! Something went wrong
                    </h3>
                    <p
                        style={{
                            color: "var(--muted-fg)",
                            marginBottom: "1rem",
                        }}>
                        {error}
                    </p>
                    <button
                        onClick={() =>
                            dispatch({ type: "SET_SEARCH", payload: "" })
                        }
                        style={{
                            padding: "0.5rem 1rem",
                            backgroundColor: "var(--primary)",
                            color: "white",
                            borderRadius: "var(--radius)",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "1rem",
                        }}>
                        Try Again
                    </button>
                </div>
            ) : loading ? (
                <div
                    style={{
                        textAlign: "center",
                        paddingTop: "4rem",
                        paddingBottom: "4rem",
                    }}>
                    <div
                        style={{
                            fontSize: "3.5rem",
                            marginBottom: "1rem",
                            animation: "spin 1s linear infinite",
                        }}>
                        🌀
                    </div>
                    <h3
                        style={{
                            fontSize: "1.875rem",
                            fontWeight: "bold",
                            color: "var(--fg)",
                            marginBottom: "0.5rem",
                        }}>
                        Loading recipes...
                    </h3>
                    <p style={{ color: "var(--muted-fg)" }}>
                        Fetching delicious recipes for you
                    </p>
                    <style>
                        {`
                  @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                  }
                `}
                    </style>
                </div>
            ) : filteredRecipes.length > 0 ? (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fill, minmax(300px, 1fr))",
                        gap: "1.5rem",
                    }}>
                    {sortedRecipes.map((recipe) => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            ) : (
                <div
                    style={{
                        textAlign: "center",
                        paddingTop: "4rem",
                        paddingBottom: "4rem",
                    }}>
                    <div
                        style={{
                            fontSize: "3.5rem",
                            marginBottom: "1rem",
                        }}>
                        🍽️
                    </div>
                    <h3
                        style={{
                            fontSize: "1.875rem",
                            fontWeight: "bold",
                            color: "var(--fg)",
                            marginBottom: "0.5rem",
                        }}>
                        No recipes found
                    </h3>
                    <p style={{ color: "var(--muted-fg)" }}>
                        Try adjusting your search or filter to find what you're
                        looking for.
                    </p>
                </div>
            )}
        </Layout>
    );
}
