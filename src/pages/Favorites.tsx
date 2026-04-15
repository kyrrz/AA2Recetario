import { NavLink } from "react-router-dom";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../contexts/FavoritesContext";
import { getRecipeDetails } from "../services/spoonacularService";
import type { Recipe } from "../types/recipe";
import Description from "../components/Description";
import Title from "../components/Title";
import BackButton from "../components/BackButton";

export default function Favorites() {
    const { favorites } = useFavorites();
    const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch recipe details for all favorited recipe IDs
    useEffect(() => {
        const fetchFavoriteRecipes = async () => {
            if (favorites.size === 0) {
                setFavoriteRecipes([]);
                return;
            }

            setLoading(true);
            setError(null);
            const recipes: Recipe[] = [];

            try {
                // Fetch details for each favorite recipe ID
                for (const id of Array.from(favorites)) {
                    try {
                        const recipe = await getRecipeDetails(id);
                        recipes.push(recipe);
                    } catch (err) {
                        console.error(`Failed to fetch recipe ${id}:`, err);
                        // Continue fetching other recipes even if one fails
                    }
                }
                setFavoriteRecipes(recipes);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load favorite recipes"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchFavoriteRecipes();
    }, [favorites]);

    return (
        <Layout>
            <div
                style={{
                    maxWidth: "80rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    paddingTop: "3rem",
                    paddingBottom: "3rem",
                }}>
                <BackButton bb="Back to recipes" />
                <Title title="My Favorite Recipes" />
                <Description
                    description="Recipes you've saved for later. Perfect for when you want to
                    revisit your favorite meals."
                />

                {error ? (
                    <div
                        style={{
                            textAlign: "center",
                            paddingTop: "4rem",
                            paddingBottom: "4rem",
                        }}>
                        <div
                            style={{
                                fontSize: "3.75rem",
                                marginBottom: "1.5rem",
                            }}>
                            ⚠️
                        </div>
                        <h3
                            style={{
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                color: "var(--destructive)",
                                marginBottom: "0.75rem",
                            }}>
                            Error loading favorites
                        </h3>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                marginBottom: "1.5rem",
                                maxWidth: "28rem",
                                marginLeft: "auto",
                                marginRight: "auto",
                            }}>
                            {error}
                        </p>
                        <NavLink
                            to="/"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.75rem 1.5rem",
                                backgroundColor: "var(--primary)",
                                color: "white",
                                borderRadius: "var(--radius)",
                                fontWeight: "bold",
                                transition: "background-color 0.2s ease",
                                textDecoration: "none",
                                fontSize: "1rem",
                            }}
                            onMouseEnter={(e) => {
                                (
                                    e.currentTarget as HTMLAnchorElement
                                ).style.backgroundColor =
                                    "rgba(255, 140, 66, 0.9)";
                            }}
                            onMouseLeave={(e) => {
                                (
                                    e.currentTarget as HTMLAnchorElement
                                ).style.backgroundColor = "var(--primary)";
                            }}>
                            Back to Recipes
                        </NavLink>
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
                        <Title title="Loading Favorites..." />
                        <Description description="Fetching your saved recipes" />
                        <style>
                            {`
                  @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                  }
                `}
                        </style>
                    </div>
                ) : favoriteRecipes.length === 0 ? (
                    <div
                        style={{
                            textAlign: "center",
                            paddingTop: "4rem",
                            paddingBottom: "4rem",
                        }}>
                        <div
                            style={{
                                fontSize: "3.75rem",
                                marginBottom: "1.5rem",
                                opacity: 0.5,
                            }}>
                            💔
                        </div>
                        <Title title="No favorites yet" />
                        <Description
                            description="Start exploring recipes and click the heart icon to
                            save your favorites. They'll appear here for quick
                            access."
                        />
                        <NavLink
                            to="/"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.75rem 1.5rem",
                                backgroundColor: "var(--primary)",
                                color: "white",
                                borderRadius: "var(--radius)",
                                fontWeight: "bold",
                                transition: "background-color 0.2s ease",
                                textDecoration: "none",
                                fontSize: "1rem",
                            }}
                            onMouseEnter={(e) => {
                                (
                                    e.currentTarget as HTMLAnchorElement
                                ).style.backgroundColor =
                                    "rgba(255, 140, 66, 0.9)";
                            }}
                            onMouseLeave={(e) => {
                                (
                                    e.currentTarget as HTMLAnchorElement
                                ).style.backgroundColor = "var(--primary)";
                            }}>
                            <Heart size={20} />
                            Explore Recipes
                        </NavLink>
                    </div>
                ) : (
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fill, minmax(300px, 1fr))",
                            gap: "1.5rem",
                        }}>
                        {favoriteRecipes.map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
