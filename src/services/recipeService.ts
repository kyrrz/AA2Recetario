const API_URL = "http://localhost:3001";
import { fetchWithAuth } from "./authService.ts";

export async function getRecipes() {
    const res = await fetch(`${API_URL}/recipes`);
    if (!res.ok) {
        throw new Error("Failed to fetch recipes");
    }
    return res.json();
}

export async function getRecipe(id: string) {
    const res = await fetch(`${API_URL}/recipes/${id}`);
    if (!res.ok) {
        throw new Error("Recipe not found");
    }
    return res.json();
}

export async function createRecipe(recipe: any) {
    const res = await fetchWithAuth(`${API_URL}/recipes`, {
        method: "POST",
        body: JSON.stringify(recipe),
    });
    if (!res.ok) {
        throw new Error("Failed creating recipe");
    }
    return res.json();
}

export async function updateRecipe(id: string, recipe: any) {
    const res = await fetchWithAuth(`${API_URL}/recipes/${id}`, {
        method: "PATCH",
        body: JSON.stringify(recipe),
    });
    if (!res.ok) {
        throw new Error("Failed updating recipe");
    }
    return res.json();
}

export async function deleteRecipe(id: string) {
    const res = await fetchWithAuth(`${API_URL}/recipes/${id}`, {
        method: "DELETE",
    });
    if (!res.ok) {
        throw new Error("Failed deleting recipe");
    }
}
