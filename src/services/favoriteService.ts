
export function getFavorites(userId: string): string[] {
    const stored = localStorage.getItem(`favorites_${userId}`);
    return stored ? JSON.parse(stored) : [];
}

export function saveFavorites(userId: string, favorites: string[]) {
    localStorage.setItem(`favorites_${userId}`, JSON.stringify(favorites));
    window.dispatchEvent(new Event("favoritesUpdated"));
}


export function toggleFavorite(userId: string, recipeId: string): string[] {
    const favorites = getFavorites(userId);
    const index = favorites.indexOf(recipeId);

    if (index >= 0) {
        favorites.splice(index, 1);
    } else {
        favorites.push(recipeId);
    }
    saveFavorites(userId, favorites);
    return favorites;
}
