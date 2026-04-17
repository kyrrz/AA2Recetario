import { useParams, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Heart, Clock, Users, ChefHat } from "lucide-react";
import Layout from "../components/Layout";
import { useFavorites } from "../contexts/FavoritesContext";
import { getRecipeDetails } from "../services/spoonacularService";
import type { Recipe } from "../types/recipe";
import BackButton from "../components/BackButton";

export default function RecipeDetail() {
    const { id } = useParams<{ id: string }>();
    const { isFavorite, toggleFavorite } = useFavorites();
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRecipe = async () => {
            if (!id) return;
            setLoading(true);
            setError(null);
            try {
                const recipeData = await getRecipeDetails(id);
                setRecipe(recipeData);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load recipe details",
                );
                setRecipe(null);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipe();
    }, [id]);

    const isRecipeFavorite = recipe ? isFavorite(recipe.id) : false;

    if (loading) {
        return (
            <Layout>
                <div
                    style={{
                        maxWidth: "56rem",
                        marginLeft: "auto",
                        marginRight: "auto",
                        paddingLeft: "1rem",
                        paddingRight: "1rem",
                        paddingTop: "6rem",
                    }}>
                    <div style={{ textAlign: "center" }}>
                        <div
                            style={{
                                fontSize: "3.5rem",
                                marginBottom: "1rem",
                                animation: "spin 1s linear infinite",
                            }}>
                            🌀
                        </div>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                fontSize: "1.125rem",
                                marginBottom: "1rem",
                            }}>
                            Loading recipe details...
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
                </div>
            </Layout>
        );
    }

    if (error || !recipe) {
        return (
            <Layout>
                <div
                    style={{
                        maxWidth: "56rem",
                        marginLeft: "auto",
                        marginRight: "auto",
                        paddingLeft: "1rem",
                        paddingRight: "1rem",
                        paddingTop: "3rem",
                    }}>
                    <div style={{ textAlign: "center" }}>
                        <div
                            style={{
                                fontSize: "3.5rem",
                                marginBottom: "1rem",
                            }}>
                            ⚠️
                        </div>
                        <p
                            style={{
                                color: "var(--destructive)",
                                fontWeight: "bold",
                                marginBottom: "0.5rem",
                                fontSize: "1.125rem",
                            }}>
                            {error || "Recipe not found"}
                        </p>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                marginBottom: "1.5rem",
                            }}>
                            {error
                                ? "Please try again later."
                                : "The recipe you're looking for doesn't exist."}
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
                </div>
            </Layout>
        );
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
                    paddingTop: "3rem",
                    paddingBottom: "1rem",
                }}>
                <BackButton bb="Back to recipes" />
            </div>
            <div
                style={{
                    maxWidth: "56rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    paddingTop: "2rem",
                    paddingBottom: "2rem",
                }}>
                <div
                    style={{
                        position: "relative",
                        height: "32rem",
                        borderRadius: "var(--radius)",
                        overflow: "hidden",
                        boxShadow: "0 10px 15px rgba(0, 0, 0, 0.1)",
                        marginBottom: "2rem",
                        border: "1px solid var(--border)",
                    }}>
                    <img
                        src={recipe.image}
                        alt={recipe.title}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />

                    {/* Favorite Button */}
                    <button
                        onClick={() => toggleFavorite(recipe.id)}
                        style={{
                            position: "absolute",
                            top: "1rem",
                            right: "1rem",
                            padding: "0.75rem",
                            borderRadius: "50%",
                            backgroundColor: "rgba(255, 255, 255, 0.9)",
                            border: "none",
                            cursor: "pointer",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            transition: "all 0.2s ease",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        onMouseEnter={(e) => {
                            (
                                e.currentTarget as HTMLButtonElement
                            ).style.backgroundColor = "white";
                            (
                                e.currentTarget as HTMLButtonElement
                            ).style.transform = "scale(1.1)";
                        }}
                        onMouseLeave={(e) => {
                            (
                                e.currentTarget as HTMLButtonElement
                            ).style.backgroundColor =
                                "rgba(255, 255, 255, 0.9)";
                            (
                                e.currentTarget as HTMLButtonElement
                            ).style.transform = "scale(1)";
                        }}>
                        <Heart
                            size={24}
                            fill={
                                isRecipeFavorite ? "var(--destructive)" : "none"
                            }
                            color={
                                isRecipeFavorite
                                    ? "var(--destructive)"
                                    : "var(--muted-fg)"
                            }
                        />
                    </button>

                    {/* Difficulty Badge */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "1rem",
                            left: "1rem",
                            padding: "0.5rem 0.75rem",
                            borderRadius: "9999px",
                            fontWeight: "600",
                            fontSize: "0.875rem",
                            backgroundColor: "rgba(255, 255, 255, 0.9)",
                            color:
                                recipe.difficulty === "Easy"
                                    ? "#22c55e"
                                    : recipe.difficulty === "Medium"
                                      ? "#d97706"
                                      : "var(--destructive)",
                        }}>
                        {recipe.difficulty}
                    </div>
                </div>

                {/* Title and Description */}
                <div style={{ marginBottom: "2rem" }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            marginBottom: "1rem",
                            gap: "1rem",
                        }}>
                        <h1
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                            }}>
                            {recipe.title}
                        </h1>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                backgroundColor: "rgba(255, 140, 66, 0.1)",
                                padding: "0.75rem",
                                borderRadius: "calc(var(--radius) - 0.25rem)",
                                flexShrink: 0,
                                fontWeight: "bold",
                                color: "var(--primary)",
                            }}>
                            <span>⭐</span>
                            <span>{recipe.rating}</span>
                        </div>
                    </div>

                    <p
                        style={{
                            fontSize: "1.125rem",
                            color: "var(--muted-fg)",
                            marginBottom: "1.5rem",
                        }}>
                        {recipe.description}
                    </p>

                    {/* Meta Information */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(150px, 1fr))",
                            gap: "1rem",
                            marginBottom: "1.5rem",
                        }}>
                        <div
                            style={{
                                backgroundColor: "var(--muted)",
                                borderRadius: "var(--radius)",
                                padding: "1rem",
                            }}>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    color: "var(--primary)",
                                    fontWeight: "600",
                                    marginBottom: "0.25rem",
                                    fontSize: "0.875rem",
                                }}>
                                <Clock size={20} />
                                Prep Time
                            </div>
                            <div
                                style={{
                                    fontSize: "1.5rem",
                                    fontWeight: "bold",
                                    color: "var(--fg)",
                                }}>
                                {recipe.prepTime}m
                            </div>
                        </div>

                        <div
                            style={{
                                backgroundColor: "var(--muted)",
                                borderRadius: "var(--radius)",
                                padding: "1rem",
                            }}>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    color: "var(--secondary)",
                                    fontWeight: "600",
                                    marginBottom: "0.25rem",
                                    fontSize: "0.875rem",
                                }}>
                                <ChefHat size={20} />
                                Cook Time
                            </div>
                            <div
                                style={{
                                    fontSize: "1.5rem",
                                    fontWeight: "bold",
                                    color: "var(--fg)",
                                }}>
                                {recipe.cookTime}m
                            </div>
                        </div>

                        <div
                            style={{
                                backgroundColor: "var(--muted)",
                                borderRadius: "var(--radius)",
                                padding: "1rem",
                            }}>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    color: "var(--accent)",
                                    fontWeight: "600",
                                    marginBottom: "0.25rem",
                                    fontSize: "0.875rem",
                                }}>
                                <Users size={20} />
                                Servings
                            </div>
                            <div
                                style={{
                                    fontSize: "1.5rem",
                                    fontWeight: "bold",
                                    color: "var(--fg)",
                                }}>
                                {recipe.servings}
                            </div>
                        </div>
                    </div>

                    {/* Tags */}
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.5rem",
                            marginBottom: "2rem",
                        }}>
                        {recipe.tags.map((tag) => (
                            <span
                                key={tag}
                                style={{
                                    padding: "0.5rem 0.75rem",
                                    backgroundColor: "rgba(82, 183, 136, 0.2)",
                                    color: "white",
                                    borderRadius: "9999px",
                                    fontSize: "0.875rem",
                                    fontWeight: "500",
                                }}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Content Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 2fr",
                        gap: "2rem",
                    }}>
                    {/* Ingredients */}
                    <div
                        style={{
                            backgroundColor: "var(--card)",
                            borderRadius: "var(--radius)",
                            padding: "1.5rem",
                            border: "1px solid var(--border)",
                            position: "sticky",
                            top: "5rem",
                            height: "fit-content",
                        }}>
                        <h2
                            style={{
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                                marginBottom: "1.5rem",
                            }}>
                            Ingredients
                        </h2>

                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "1rem",
                            }}>
                            {recipe.ingredients.map((ingredient, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: "0.75rem",
                                    }}>
                                    <input
                                        type="checkbox"
                                        style={{
                                            width: "1.25rem",
                                            height: "1.25rem",
                                            marginTop: "0.25rem",
                                            cursor: "pointer",
                                            border: "1px solid var(--border)",
                                            borderRadius:
                                                "calc(var(--radius) - 0.5rem)",
                                        }}
                                        id={`ingredient-${index}`}
                                    />
                                    <label
                                        htmlFor={`ingredient-${index}`}
                                        style={{ flex: 1, cursor: "pointer" }}>
                                        <div
                                            style={{
                                                fontWeight: "500",
                                                color: "var(--fg)",
                                            }}>
                                            {ingredient.amount}{" "}
                                            {ingredient.unit}
                                        </div>
                                        <div
                                            style={{
                                                fontSize: "0.875rem",
                                                color: "var(--muted-fg)",
                                            }}>
                                            {ingredient.name}
                                        </div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Instructions */}
                    <div>
                        <h2
                            style={{
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                                marginBottom: "1.5rem",
                            }}>
                            Instructions
                        </h2>

                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "1.5rem",
                                marginBottom: "2rem",
                            }}>
                            {recipe.instructions.map((instruction, index) => (
                                <div
                                    key={index}
                                    style={{ display: "flex", gap: "1rem" }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            width: "2.5rem",
                                            height: "2.5rem",
                                            borderRadius: "50%",
                                            backgroundColor: "var(--primary)",
                                            color: "white",
                                            fontWeight: "bold",
                                            flexShrink: 0,
                                        }}>
                                        {index + 1}
                                    </div>
                                    <div
                                        style={{
                                            paddingTop: "0.25rem",
                                            color: "var(--fg)",
                                            lineHeight: "1.6",
                                        }}>
                                        {instruction}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Add to Favorites Button */}
                        <button
                            onClick={() => toggleFavorite(recipe.id)}
                            style={{
                                width: "100%",
                                padding: "1rem",
                                borderRadius: "var(--radius)",
                                fontWeight: "bold",
                                fontSize: "1.125rem",
                                transition: "all 0.2s ease",
                                border: "none",
                                cursor: "pointer",
                                marginTop: "2rem",
                                backgroundColor: isRecipeFavorite
                                    ? "var(--primary)"
                                    : "var(--secondary)",
                                color: "white",
                            }}
                            onMouseEnter={(e) => {
                                (
                                    e.currentTarget as HTMLButtonElement
                                ).style.backgroundColor = isRecipeFavorite
                                    ? "rgba(255, 140, 66, 0.9)"
                                    : "rgba(82, 183, 136, 0.9)";
                            }}
                            onMouseLeave={(e) => {
                                (
                                    e.currentTarget as HTMLButtonElement
                                ).style.backgroundColor = isRecipeFavorite
                                    ? "var(--primary)"
                                    : "var(--secondary)";
                            }}>
                            {isRecipeFavorite
                                ? "❤️ Added to Favorites"
                                : "💚 Add to Favorites"}
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
