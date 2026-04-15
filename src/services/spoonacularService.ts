import type { Recipe, Ingredient } from "../types/recipe";

const SPOONACULAR_API_KEY = "sssssssssss";
const SPOONACULAR_BASE_URL = "https://api.spoonacular.com/recipes";

interface SpoonacularSearchResult {
    id: number;
    title: string;
    image: string;
    usedIngredientCount: number;
    missedIngredientCount: number;
    usedIngredients: Array<{
        id: number;
        original: string;
        amount: number;
        unit: string;
        name: string;
    }>;
    missedIngredients: Array<{
        id: number;
        original: string;
        amount: number;
        unit: string;
        name: string;
    }>;
}

interface SpoonacularRecipeDetail {
    id: number;
    title: string;
    image: string;
    readyInMinutes: number;
    cookingMinutes: number;
    servings: number;
    sourceUrl: string;
    summary: string;
    extendedIngredients: Array<{
        id: number;
        name: string;
        amount: number;
        unit: string;
        original: string;
    }>;
    analyzedInstructions: Array<{
        name: string;
        steps: Array<{
            number: number;
            step: string;
            ingredients: Array<{ id: number; name: string }>;
            equipment: Array<{ id: number; name: string }>;
        }>;
    }>;
    vegan: boolean;
    vegetarian: boolean;
    glutenFree: boolean;
    dairyFree: boolean;
    spoonacularScore: number;
}

/**
 * Maps Spoonacular search result to internal Recipe format with defaults
 */
export function mapSearchResultToRecipe(
    result: SpoonacularSearchResult,
): Recipe {
    const allIngredients = [
        ...result.usedIngredients,
        ...result.missedIngredients,
    ];

    const ingredients: Ingredient[] = allIngredients.slice(0, 5).map((ing) => ({
        name: ing.name || ing.original.split(" ").slice(1).join(" "),
        amount: ing.amount || 0,
        unit: ing.unit || "",
    }));

    // Generate tags based on available info
    const tags: string[] = [];
    if (result.usedIngredientCount > 5) tags.push("Complete");
    if (result.missedIngredientCount < 3) tags.push("Easy");
    tags.push("From Spoonacular");

    return {
        id: String(result.id),
        title: result.title,
        description: `Recipe with ${result.usedIngredientCount} ingredients you have and ${result.missedIngredientCount} you might need.`,
        image: result.image,
        cookTime: 30,
        prepTime: 10,
        servings: 4,
        rating: 4.5,
        difficulty: result.missedIngredientCount < 3 ? "Easy" : "Medium",
        ingredients: ingredients,
        instructions: [`Prepare according to recipe on Spoonacular`],
        tags: tags,
    };
}

/**
 * Maps detailed recipe info to internal Recipe format
 */
export function mapDetailToRecipe(detail: SpoonacularRecipeDetail): Recipe {
    const ingredients: Ingredient[] = (detail.extendedIngredients || [])
        .slice(0, 10)
        .map((ing) => ({
            name: ing.name,
            amount: ing.amount || 0,
            unit: ing.unit || "",
        }));

    const instructions: string[] = [];
    if (detail.analyzedInstructions && detail.analyzedInstructions.length > 0) {
        detail.analyzedInstructions.forEach((instruction) => {
            instruction.steps.forEach((step) => {
                instructions.push(step.step);
            });
        });
    }

    // Generate tags
    const tags: string[] = [];
    if (detail.vegetarian) tags.push("Vegetarian");
    if (detail.vegan) tags.push("Vegan");
    if (detail.glutenFree) tags.push("Gluten-Free");
    if (detail.dairyFree) tags.push("Dairy-Free");
    if (tags.length === 0) tags.push("Omnivore");

    // Estimate difficulty based on number of steps and ingredients
    let difficulty: "Easy" | "Medium" | "Hard" = "Medium";
    if (instructions.length < 5) {
        difficulty = "Easy";
    } else if (instructions.length > 12) {
        difficulty = "Hard";
    }

    // Estimate rating from Spoonacular score
    const rating = detail.spoonacularScore || 50;

    return {
        id: String(detail.id),
        title: detail.title,
        description: detail.summary
            ? detail.summary.replace(/<[^>]*>/g, "").slice(0, 200)
            : "A delicious recipe from Spoonacular",
        image: detail.image,
        cookTime: Math.max(5, detail.cookingMinutes || 30),
        prepTime: Math.max(
            5,
            detail.readyInMinutes - detail.cookingMinutes || 30,
        ),
        servings: detail.servings || 4,
        rating: Number(rating.toFixed(1)),
        difficulty: difficulty,
        ingredients: ingredients,
        instructions: instructions || ["Follow the recipe on Spoonacular"],
        tags: tags,
    };
}

/**
 * Search recipes using Spoonacular API
 */
export async function searchRecipes(query: string): Promise<Recipe[]> {
    try {
        const params = new URLSearchParams({
            apiKey: SPOONACULAR_API_KEY,
            query: query,
            number: "12",
            addRecipeInformation: "true",
            fillIngredients: "true",
        });

        const response = await fetch(
            `${SPOONACULAR_BASE_URL}/complexSearch?${params}`,
        );

        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }

        const data = await response.json();
        const recipes: Recipe[] = (data.results || [])
            .slice(0, 12)
            .map(mapSearchResultToRecipe);

        return recipes;
    } catch (error) {
        console.error("Error searching recipes:", error);
        throw error;
    }
}

/**
 * Get detailed recipe information
 */
export async function getRecipeDetails(id: string): Promise<Recipe> {
    try {
        const params = new URLSearchParams({
            apiKey: SPOONACULAR_API_KEY,
            includeNutrition: "false",
        });

        const response = await fetch(
            `${SPOONACULAR_BASE_URL}/${id}/information?${params}`,
        );

        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }

        const data: SpoonacularRecipeDetail = await response.json();
        return mapDetailToRecipe(data);
    } catch (error) {
        console.error("Error fetching recipe details:", error);
        throw error;
    }
}

/**
 * Get trending recipes (without search query)
 */
export async function getTrendingRecipes(): Promise<Recipe[]> {
    try {
        const params = new URLSearchParams({
            apiKey: SPOONACULAR_API_KEY,
            number: "12",
            addRecipeInformation: "true",
            sort: "popularity",
        });

        const response = await fetch(
            `${SPOONACULAR_BASE_URL}/random?${params}`,
        );

        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }

        const data = await response.json();
        const recipes: Recipe[] = (data.recipes || [])
            .slice(0, 12)
            .map(mapDetailToRecipe);

        return recipes;
    } catch (error) {
        console.error("Error fetching trending recipes:", error);
        throw error;
    }
}
