import { useReducer, useEffect } from "react";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { getRecipes, deleteRecipe } from "../services/recipeService";

type Recipe = {
    id: string;
    title: string;
    servings: number;
    rating: number;
    createdAt: string;
};

type State = {
    recipes: Recipe[];
    loading: boolean;
    error: string;

    search: string;
    servingsFilter: string;
    sortRatingAsc: boolean;
    dateFilter: "all" | "today" | "week" | "month";
};

const initialState: State = {
    recipes: [],
    loading: true,
    error: "",

    search: "",
    servingsFilter: "all",
    sortRatingAsc: false,
    dateFilter: "all",
};

type Action =
    | { type: "FETCH_START" }
    | { type: "FETCH_SUCCESS"; payload: Recipe[] }
    | { type: "FETCH_ERROR"; payload: string }
    | { type: "SET_SEARCH"; payload: string }
    | { type: "SET_SERVINGS"; payload: string }
    | { type: "SET_DATE_FILTER"; payload: State["dateFilter"] }
    | { type: "TOGGLE_SORT" };

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, loading: true, error: "" };
        case "FETCH_SUCCESS":
            return { ...state, loading: false, recipes: action.payload };
        case "FETCH_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "SET_SEARCH":
            return { ...state, search: action.payload };
        case "SET_SERVINGS":
            return { ...state, servingsFilter: action.payload };
        case "SET_DATE_FILTER":
            return { ...state, dateFilter: action.payload };
        case "TOGGLE_SORT":
            return { ...state, sortRatingAsc: !state.sortRatingAsc };
        default:
            return state;
    }
}

export default function AdminRecipes() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        fetchRecipes();
    }, []);

    async function fetchRecipes() {
        dispatch({
            type: "FETCH_START",
        });

        try {
            const data = await getRecipes();
            dispatch({
                type: "FETCH_SUCCESS",
                payload: data,
            });
        } catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: "Error fetching recipes",
            });
        }
    }

    async function handleDeleteRecipe(id: string) {
        try {
            await deleteRecipe(id, token!);
            fetchRecipes();
        } catch (error) {
            console.error("Error deleting recipe:", error);
        }
    }

    const filteredRecipes = state.recipes
        .filter((recipe) =>
            recipe.title.toLowerCase().includes(state.search.toLowerCase()),
        )
        .filter((recipe) => {
            if (state.servingsFilter === "all") return true;

            if (state.servingsFilter === "1-3") return recipe.servings <= 3;
            if (state.servingsFilter === "4-6")
                return recipe.servings >= 4 && recipe.servings <= 6;
            if (state.servingsFilter === "7+") return recipe.servings >= 7;
        })
        .filter((recipe) => {
            if (state.dateFilter === "all") return true;

            const created = new Date(recipe.createdAt);

            if (isNaN(created.getTime())) return false;

            const now = new Date();

            const diffDays =
                (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);

            if (state.dateFilter === "today") return diffDays <= 1;
            if (state.dateFilter === "week") return diffDays <= 7;
            if (state.dateFilter === "month") return diffDays <= 30;

            return true;
        });

    const sortedRecipes = [...filteredRecipes].sort((a, b) => {
        if (state.sortRatingAsc) {
            return a.rating - b.rating;
        }

        return b.rating - a.rating;
    });

    const totalRecipes = state.recipes.length;

    const avgRating =
        state.recipes.length > 0
            ? (
                  state.recipes.reduce((acc, r) => acc + r.rating, 0) /
                  state.recipes.length
              ).toFixed(1)
            : 0;
    return (
        <Layout>
            <div style={{ maxWidth: "64rem", margin: "auto", padding: "2rem" }}>
                <BackButton bb="Back to dashboard" />
                <div style={{ padding: "2rem" }}>
                    <h1>Manage Recipes</h1>

                    <div
                        style={{
                            display: "flex",
                            gap: "1rem",
                            marginBottom: "2rem",
                        }}>
                        <div style={summaryCard}>
                            <b>Total Recipes</b>
                            <p>{totalRecipes}</p>
                        </div>

                        <div style={summaryCard}>
                            <b>Avg Rating</b>
                            <p>{avgRating}</p>
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "1rem",
                            marginBottom: "1rem",
                            flexWrap: "wrap",
                        }}>
                        <input
                            type="text"
                            placeholder="Search recipes..."
                            value={state.search}
                            onChange={(e) =>
                                dispatch({
                                    type: "SET_SEARCH",
                                    payload: e.target.value,
                                })
                            }
                            style={inputStyle}
                        />

                        <select
                            value={state.servingsFilter}
                            onChange={(e) =>
                                dispatch({
                                    type: "SET_SERVINGS",
                                    payload: e.target.value,
                                })
                            }>
                            <option value="all">All servings</option>
                            <option value="1-3">1-3 people</option>
                            <option value="4-6">4-6 people</option>
                            <option value="7+">7+ people</option>
                        </select>

                        <select
                            value={state.dateFilter}
                            onChange={(e) =>
                                dispatch({
                                    type: "SET_DATE_FILTER",
                                    payload: e.target.value as any,
                                })
                            }>
                            <option value="all">All time</option>
                            <option value="today">Today</option>
                            <option value="week">Last 7 days</option>
                            <option value="month">Last 30 days</option>
                        </select>

                        <button
                            onClick={() =>
                                dispatch({
                                    type: "TOGGLE_SORT",
                                })
                            }
                            style={buttonStyle}>
                            Sort Rating
                            {state.sortRatingAsc ? " ↑" : " ↓"}
                        </button>
                    </div>

                    {state.loading && <p>Loading recipes...</p>}

                    {state.error && (
                        <p style={{ color: "red" }}>{state.error}</p>
                    )}

                    {!state.loading && sortedRecipes.length === 0 && (
                        <p>No recipes found</p>
                    )}

                    {!state.loading && sortedRecipes.length > 0 && (
                        <table
                            style={{
                                width: "100%",
                            }}>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Servings</th>
                                    <th>Rating</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sortedRecipes.map((recipe) => (
                                    <tr key={recipe.id}>
                                        <td>{recipe.title}</td>

                                        <td>{recipe.servings}</td>

                                        <td>⭐ {recipe.rating.toFixed(1)}</td>
                                        <td>
                                            {new Date(
                                                recipe.createdAt,
                                            ).toLocaleDateString()}
                                        </td>
                                        <td>
                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/admin/recipes/edit/${recipe.id}`,
                                                    )
                                                }>
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteRecipe(
                                                        recipe.id,
                                                    )
                                                }>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </Layout>
    );
}
const summaryCard: React.CSSProperties = {
    flex: 1,
    padding: "1rem",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    backgroundColor: "var(--card)",
};

const inputStyle: React.CSSProperties = {
    padding: "0.5rem",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
};

const buttonStyle: React.CSSProperties = {
    padding: "0.5rem 1rem",
    borderRadius: "var(--radius)",
    border: "none",
    backgroundColor: "var(--primary)",
    color: "white",
    cursor: "pointer",
};
