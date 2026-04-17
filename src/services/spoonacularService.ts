const API_BASE_URL = "http://localhost:3001/recipes";

/**
 * Search recipes using Spoonacular API
 */
export async function searchRecipes(query: string) {
    try {
        const response = await fetch(`${API_BASE_URL}/import/search/${query}`);

        if (!response.ok) {
            throw new Error("Error searching recipes");
        }

        const data = await response.json();

        return data;
    } catch (error) {
        console.error("Error searching recipes:", error);
        throw error;
    }
}

/**
 * Get detailed recipe information
 */
export async function getRecipeDetails(id: string) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Error fetching recipe details");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching recipe details:", error);
        throw error;
    }
}
/**
 * Get trending recipes (without search query)
 */
export async function getTrendingRecipes() {
    try {
        const response = await fetch(`${API_BASE_URL}`);

        if (!response.ok) {
            throw new Error("Error fetching recipes");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching recipes:", error);
        throw error;
    }
}
