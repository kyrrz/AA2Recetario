import { useAuth } from "../contexts/AuthContext.tsx";
import { Heart } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites.ts";
export default function FavoriteButton({ recipeId }: { recipeId: string }) {
    const { user } = useAuth();
    const { isFavorite, toggleFavorite } = useFavorites();
    const fav = isFavorite(recipeId);

    return (
        <button
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(recipeId);
            }}
            disabled={!user}
            style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                padding: "0.75rem",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                border: "none",
                cursor: user ? "pointer" : "not-allowed",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "white";
                (e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(1.1)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "rgba(255, 255, 255, 0.9)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(1)";
            }}>
            <Heart
                size={24}
                fill={fav ? "var(--destructive)" : "none"}
                color={fav ? "var(--destructive)" : "var(--muted-fg)"}
            />
        </button>
    );
}
