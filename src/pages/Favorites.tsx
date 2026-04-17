import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { getRecipeDetails } from "../services/spoonacularService";
import type { Recipe } from "../types/recipe";
import Title from "../components/Title";
import Description from "../components/Description";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";

export default function Favorites() {
    const { user } = useAuth();

    const storageKey = user ? `favorites_${user.id}` : null;

    const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!storageKey) return;

        const fetchFavorites = async () => {
            setLoading(true);
            setError(null);

            try {
                const stored = localStorage.getItem(storageKey);
                const ids: string[] = stored ? JSON.parse(stored) : [];

                const recipes: Recipe[] = [];

                for (const id of ids) {
                    try {
                        const recipe = await getRecipeDetails(id);
                        recipes.push(recipe);
                    } catch (err) {
                        console.error(err);
                    }
                }

                setFavoriteRecipes(recipes);
            } catch (err) {
                setError("Error loading favorites");
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, [storageKey]);

    return (
        <Layout>
            <div style={{ maxWidth: "80rem", margin: "auto", padding: "1rem" }}>
                <BackButton bb="Back to recipes" />
                <Title title="My Favorites" />
                <Description description="Saved recipes" />
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p style={{ color: "red" }}>{error}</p>
            ) : favoriteRecipes.length === 0 ? (
                <p>No favorites yet</p>
            ) : (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fill, minmax(300px, 1fr))",
                        gap: "1rem",
                    }}>
                    {favoriteRecipes.map((r) => (
                        <RecipeCard key={r.id} recipe={r} />
                    ))}
                </div>
            )}
        </Layout>
    );
}
