import { NavLink } from "react-router-dom";
import { Heart, Clock, Users } from "lucide-react";
import type { Recipe } from "../types/recipe";
import { useFavorites } from "../contexts/FavoritesContext";

interface RecipeCardProps {
    recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const isRecipeFavorite = isFavorite(recipe.id);

    return (
        <NavLink
            to={`/recipe/${recipe.id}`}
            style={{
                textDecoration: "none",
                color: "inherit",
                display: "block",
                height: "100%",
            }}>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    backgroundColor: "var(--card)",
                    borderRadius: "var(--radius)",
                    overflow: "hidden",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                    transition: "all 0.3s ease",
                    border: "1px solid var(--border)",
                }}
                onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.boxShadow = "0 10px 15px rgba(0, 0, 0, 0.1)";
                    el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.05)";
                    el.style.transform = "translateY(0)";
                }}>
                {/* Image Container */}
                <div
                    style={{
                        position: "relative",
                        height: "12rem",
                        overflow: "hidden",
                        backgroundColor: "var(--muted)",
                    }}>
                    <img
                        src={recipe.image}
                        alt={recipe.title}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            transition: "transform 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            (e.target as HTMLImageElement).style.transform =
                                "scale(1.05)";
                        }}
                        onMouseLeave={(e) => {
                            (e.target as HTMLImageElement).style.transform =
                                "scale(1)";
                        }}
                    />

                    {/* Favorite Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(recipe.id);
                        }}
                        style={{
                            position: "absolute",
                            top: "0.75rem",
                            right: "0.75rem",
                            padding: "0.5rem",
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
                            size={20}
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
                            top: "0.75rem",
                            left: "0.75rem",
                            padding: "0.25rem 0.75rem",
                            backgroundColor: "rgba(255, 255, 255, 0.9)",
                            borderRadius: "9999px",
                            fontSize: "0.75rem",
                            fontWeight: "600",
                            color:
                                recipe.difficulty === "Easy"
                                    ? "#22c55e"
                                    : recipe.difficulty === "Medium"
                                    ? "#d97706"
                                    : "var(--destructive)",
                        }}>
                        {recipe.difficulty}
                    </div>

                    {/* Rating Badge */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "0.75rem",
                            left: "0.75rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                            backgroundColor: "rgba(255, 255, 255, 0.9)",
                            padding: "0.25rem 0.5rem",
                            borderRadius: "9999px",
                            fontSize: "0.875rem",
                            fontWeight: "600",
                        }}>
                        <span>⭐</span>
                        <span style={{ color: "brown" }}>{recipe.rating}</span>
                    </div>
                </div>

                {/* Content */}
                <div
                    style={{
                        padding: "1rem",
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}>
                    <h3
                        style={{
                            fontSize: "1.125rem",
                            fontWeight: "bold",
                            color: "var(--fg)",
                            marginBottom: "0.5rem",
                            lineHeight: "1.4",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            transition: "color 0.2s ease",
                        }}>
                        {recipe.title}
                    </h3>

                    <p
                        style={{
                            fontSize: "0.875rem",
                            color: "var(--muted-fg)",
                            marginBottom: "1rem",
                            lineHeight: "1.4",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            flex: 1,
                        }}>
                        {recipe.description}
                    </p>

                    {/* Meta Info */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            fontSize: "0.875rem",
                            color: "var(--muted-fg)",
                            marginBottom: "1rem",
                        }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.25rem",
                            }}>
                            <Clock size={16} />
                            <span>{recipe.cookTime}m</span>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.25rem",
                            }}>
                            <Users size={16} />
                            <span>{recipe.servings}</span>
                        </div>
                    </div>

                    {/* Tags */}
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.5rem",
                        }}>
                        {recipe.tags.slice(0, 2).map((tag) => (
                            <span
                                key={tag}
                                style={{
                                    fontSize: "0.75rem",
                                    padding: "0.25rem 0.5rem",
                                    backgroundColor: "rgba(82, 183, 136, 0.2)",
                                    color: "white",
                                    borderRadius: "9999px",
                                    fontWeight: "500",
                                }}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </NavLink>
    );
}
