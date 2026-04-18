import { useAuth } from "../contexts/AuthContext";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export default function FavoriteButton({ recipeId }: { recipeId: string }) {
    const { user } = useAuth();
    const [isFav, setIsFav] = useState(false);

    const storageKey = user ? `favorites_${user.id}` : null;

    useEffect(() => {
        if (!storageKey) return;

        const stored = localStorage.getItem(storageKey);
        const ids: string[] = stored ? JSON.parse(stored) : [];

        setIsFav(ids.includes(recipeId));
    }, [storageKey, recipeId]);

    function toggle() {
        if (!storageKey) return;

        const stored = localStorage.getItem(storageKey);
        const ids: string[] = stored ? JSON.parse(stored) : [];

        let updated: string[];

        if (ids.includes(recipeId)) {
            updated = ids.filter((id) => id !== recipeId);
        } else {
            updated = [...ids, recipeId];
        }

        localStorage.setItem(storageKey, JSON.stringify(updated));
        setIsFav(updated.includes(recipeId));
        window.dispatchEvent(new Event("favoritesUpdated"));
    }

    return (
        <button
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggle();
            }}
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
                fill={isFav ? "var(--destructive)" : "none"}
                color={isFav ? "var(--destructive)" : "var(--muted-fg)"}
            />
        </button>
    );
}
