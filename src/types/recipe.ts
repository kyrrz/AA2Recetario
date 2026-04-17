export interface Recipe {
    id: string;
    title: string;
    description: string;
    image: string;
    cookTime: number;
    prepTime: number;
    servings: number;
    rating: number;
    difficulty: "Easy" | "Medium" | "Hard";
    ingredients: Ingredient[];
    instructions: string[];
    tags: string[];
}

export interface Ingredient {
    name: string;
    amount: number;
    unit: string;
}

export interface Instructions {
    id: string;
    stepNumber: number;
    text: string;
    recipeId: string;
}
