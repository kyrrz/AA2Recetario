import { useEffect, useState } from "react";
import Layout from "../components/Layout.tsx";
import RecipeCard from "../components/RecipeCard.tsx";
import { getRecipe } from "../services/recipeService.ts";
import type { Recipe } from "../types/recipe";
import Title from "../components/Title.tsx";
import Description from "../components/Description.tsx";
import BackButton from "../components/BackButton.tsx";
import { useAuth } from "../contexts/AuthContext.tsx";
import { useFavorites } from "../hooks/useFavorites.ts";

export default function Favorites() {
    const { user } = useAuth();
    const {
        favorites,
        loading: favLoading,
        loadFavorites,
        error: contextError,
    } = useFavorites();

    const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    useEffect(() => {
        if (!user) return;
        loadFavorites();
    }, [user]);

    useEffect(() => {
        const fetchRecipes = async () => {
            setLoading(true);
            setLocalError(null);

            try {
                const recipes: Recipe[] = [];

                for (const id of Array.from(favorites)) {
                    const recipe = await getRecipe(id);
                    recipes.push(recipe);
                }

                setFavoriteRecipes(recipes);
            } catch (err) {
                setLocalError("Error loading favorite recipes");
            } finally {
                setLoading(false);
            }
        };

        if (favorites.size > 0) {
            fetchRecipes();
        } else {
            setFavoriteRecipes([]);
        }
    }, [favorites]);
    const displayError = contextError || localError;

    return (
        <Layout>
            <div style={{ maxWidth: "80rem", margin: "auto", padding: "1rem" }}>
                <BackButton bb="Back to recipes" />
                <Title title="My Favorites" />
                <Description description="Saved recipes" />
            </div>

            {loading || favLoading ? (
                <p>Loading...</p>
            ) : displayError ? (
                <p style={{ color: "red" }}>{displayError}</p>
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
