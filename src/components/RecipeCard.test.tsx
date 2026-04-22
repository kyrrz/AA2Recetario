import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../types/recipe";

vi.mock("./FavoriteButton", () => ({
    default: ({ recipeId }: { recipeId: string }) => (
        <button data-testid={`fav-${recipeId}`}>♡</button>
    ),
}));

const MOCK_RECIPE: Recipe = {
    id: "42",
    title: "Paella Valenciana",
    description: "A classic Spanish rice dish.",
    image: "https://example.com/paella.jpg",
    cookTime: 60,
    servings: 4,
    rating: 4.7,
    difficulty: "Medium",
    tags: ["Spanish", "Rice", "Seafood"],
    prepTime: 30,
    ingredients: [],
    instructions: [
        "Heat the broth in a pot.",
        "Add the rice and simmer for 20 minutes.",
        "Add the vegetables and cook for another 10 minutes.",
    ],
};

function renderRecipeCard(recipe: Recipe = MOCK_RECIPE) {
    return render(
        <MemoryRouter>
            <RecipeCard recipe={recipe} />
        </MemoryRouter>,
    );
}

describe("RecipeCard", () => {
    afterEach(() => cleanup());

    it("links to the correct recipe detail page", () => {
        renderRecipeCard();
        expect(screen.getByRole("link").getAttribute("href")).toBe(
            "/recipe/42",
        );
    });

    it("renders the recipe title", () => {
        renderRecipeCard();
        expect(screen.getByText("Paella Valenciana")).toBeDefined();
    });

    it("renders the recipe description", () => {
        renderRecipeCard();
        expect(screen.getByText("A classic Spanish rice dish.")).toBeDefined();
    });

    it("renders the recipe image with correct src and alt", () => {
        renderRecipeCard();
        const img = screen.getByRole("img");
        expect(img.getAttribute("src")).toBe("https://example.com/paella.jpg");
        expect(img.getAttribute("alt")).toBe("Paella Valenciana");
    });

    it("renders the difficulty badge", () => {
        renderRecipeCard();
        expect(screen.getByText("Medium")).toBeDefined();
    });

    it("renders the rating", () => {
        renderRecipeCard();
        expect(screen.getByText("4.7")).toBeDefined();
    });

    it("renders the cook time", () => {
        renderRecipeCard();
        expect(screen.getByText("60m")).toBeDefined();
    });

    it("renders the servings count", () => {
        renderRecipeCard();
        expect(screen.getByText("4")).toBeDefined();
    });

    it("renders at most 2 tags", () => {
        renderRecipeCard();
        expect(screen.getByText("Spanish")).toBeDefined();
        expect(screen.getByText("Rice")).toBeDefined();
        expect(screen.queryByText("Seafood")).toBeNull();
    });

    it("renders all tags when there are fewer than 2", () => {
        renderRecipeCard({ ...MOCK_RECIPE, tags: ["Vegan"] });
        expect(screen.getByText("Vegan")).toBeDefined();
    });

    it("renders the FavoriteButton with the recipe id", () => {
        renderRecipeCard();
        expect(screen.getByTestId("fav-42")).toBeDefined();
    });
    
    it("renders Easy difficulty badge", () => {
        renderRecipeCard({ ...MOCK_RECIPE, difficulty: "Easy" });
        expect(screen.getByText("Easy")).toBeDefined();
    });

    it("renders Hard difficulty badge", () => {
        renderRecipeCard({ ...MOCK_RECIPE, difficulty: "Hard" });
        expect(screen.getByText("Hard")).toBeDefined();
    });
});
