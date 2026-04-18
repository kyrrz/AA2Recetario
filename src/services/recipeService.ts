const API_URL = "http://localhost:3001";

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

export async function createRecipe(recipe: any, token: string) {
    const res = await fetch(`${API_URL}/recipes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(recipe),
    });
    if (!res.ok) {
        throw new Error("Failed creating recipe");
    }
    return res.json();
}

export async function updateRecipe(id: string, recipe: any, token: string) {
    const res = await fetch(`${API_URL}/recipes/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(recipe),
    });
    if (!res.ok) {
        throw new Error("Failed updating recipe");
    }
    return res.json();
}

export async function deleteRecipe(id: string, token: string) {
    const res = await fetch(`${API_URL}/recipes/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok) {
        throw new Error("Failed deleting recipe");
    }
}
