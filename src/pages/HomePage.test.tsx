/**
 * Feature: Home Page
 *
 * As a user visiting the recipe app
 * I want to see, search, filter and sort recipes
 * So that I can find the meal I'm looking for
 */

import {
    render,
    screen,
    cleanup,
    waitFor,
    fireEvent,
    act,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Home from "./HomePage";
import type { Recipe } from "../types/recipe";
import { renderWithProviders } from "../test-utils";
import type { useFavorites } from "../hooks/useFavorites";

vi.mock("../components/Layout", () => ({
    default: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="layout">{children}</div>
    ),
}));

vi.mock("../components/RecipeCard", () => ({
    default: ({ recipe }: { recipe: Recipe }) => (
        <div data-testid="recipe-card">{recipe.title}</div>
    ),
}));

vi.mock("../components/Title", () => ({
    default: ({ title }: { title: string }) => <h1>{title}</h1>,
}));

vi.mock("../components/Description", () => ({
    default: ({ description }: { description: string }) => <p>{description}</p>,
}));

vi.mock("../hooks/useFavorites", () => ({
    useFavorites: () => ({ favorites: new Set(["1", "2"]) }),
}));

const mockSearchRecipes = vi.fn();
const mockGetTrendingRecipes = vi.fn();

vi.mock("../services/spoonacularService", () => ({
    searchRecipes: (...args: unknown[]) => mockSearchRecipes(...args),
    getTrendingRecipes: (...args: unknown[]) => mockGetTrendingRecipes(...args),
}));

const makeRecipe = (overrides: Partial<Recipe> = {}): Recipe => ({
    id: "1",
    title: "Paella",
    description: "A classic dish",
    image: "https://example.com/paella.jpg",
    cookTime: 60,
    servings: 4,
    rating: 4.5,
    difficulty: "Medium",
    tags: ["Spanish"],
    prepTime: 30,
    ingredients: [],
    instructions: ["Step 1", "Step 2"],
    ...overrides,
});

const TRENDING_RECIPES: Recipe[] = [
    makeRecipe({
        id: "1",
        title: "Paella",
        difficulty: "Medium",
        rating: 4.5,
        cookTime: 60,
        tags: ["Spanish"],
    }),
    makeRecipe({
        id: "2",
        title: "Gazpacho",
        difficulty: "Easy",
        rating: 3.8,
        cookTime: 15,
        tags: ["Vegan"],
    }),
    makeRecipe({
        id: "3",
        title: "Fabada",
        difficulty: "Hard",
        rating: 4.9,
        cookTime: 120,
        tags: ["Spanish"],
    }),
];

function renderHome() {
    return renderWithProviders(<Home />);
}

async function waitForRecipes() {
    await act(async () => {
        await vi.runAllTimersAsync();
    });

    await waitFor(() => expect(mockGetTrendingRecipes).toHaveBeenCalled());
}

describe("Feature: Home Page", () => {
    beforeEach(() => {
        vi.useFakeTimers({ shouldAdvanceTime: true });
        mockGetTrendingRecipes.mockResolvedValue(TRENDING_RECIPES);
        mockSearchRecipes.mockResolvedValue([]);
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
        cleanup();
    });

    describe("Scenario: User visits the home page", () => {
        it(`
            Given the user navigates to /
            When the page loads
            Then the page title is visible
        `, async () => {
            renderHome();
            expect(
                screen.getByText("Discover Amazing Recipes"),
            ).toBeInTheDocument();
        });

        it(`
            Given the user navigates to /
            When the page loads
            Then a loading indicator is shown while recipes are being fetched
        `, () => {
            renderHome();
            expect(screen.getByText("Loading recipes...")).toBeDefined();
        });

        it(`
            Given the user navigates to /
            When trending recipes load successfully
            Then the recipe cards are displayed
        `, async () => {
            renderHome();
            await waitForRecipes();

            expect(screen.getAllByTestId("recipe-card")).toHaveLength(3);
        });

        it(`
            Given the user navigates to /
            When trending recipes load successfully
            Then the stats show the correct number of recipes found
        `, async () => {
            renderHome();
            await waitForRecipes();

            expect(screen.getByText("3")).toBeDefined();
            expect(screen.getByText("Recipes Found")).toBeDefined();
        });

        it(`
            Given the user navigates to /
            When the page loads
            Then the saved favorites count is shown from context
        `, async () => {
            renderHome();
            await waitForRecipes();

            expect(screen.getByText("2")).toBeDefined();
            expect(screen.getByText("Saved Favorites")).toBeDefined();
        });

        it(`
            Given the user navigates to /
            When the page loads
            Then all filter tags are visible
        `, async () => {
            renderHome();
            await waitForRecipes();

            [
                "All",
                "Easy",
                "Medium",
                "Hard",
                "Vegetarian",
                "Vegan",
                "Gluten-Free",
            ].forEach((tag) => expect(screen.getByText(tag)).toBeDefined());
        });
    });

    describe("Scenario: User searches for recipes", () => {
        it(`
            Given the user is on the home page
            When the user types a query in the search bar
            Then searchRecipes is called with that query after a debounce
        `, async () => {
            const user = userEvent.setup({
                advanceTimers: vi.advanceTimersByTimeAsync.bind(vi),
            });
            mockSearchRecipes.mockResolvedValue([
                makeRecipe({ title: "Sushi" }),
            ]);
            renderHome();
            await waitForRecipes();

            const input = screen.getByPlaceholderText(/search recipes/i);
            await user.type(input, "Sushi");
            await waitForRecipes();

            expect(mockSearchRecipes).toHaveBeenCalledWith("Sushi");
        });

        it(`
            Given the user has typed a search query
            When the results load
            Then only the matching recipe cards are shown
        `, async () => {
            const user = userEvent.setup({
                advanceTimers: vi.advanceTimersByTimeAsync.bind(vi),
            });
            mockSearchRecipes.mockResolvedValue([
                makeRecipe({ id: "99", title: "Sushi" }),
            ]);
            renderHome();
            await waitForRecipes();

            const input = screen.getByPlaceholderText(/search recipes/i);
            await user.type(input, "Sushi");
            await waitForRecipes();

            expect(screen.getAllByTestId("recipe-card")).toHaveLength(1);
            expect(screen.getByText("Sushi")).toBeDefined();
        });

        it(`
            Given the user types a query that returns no results
            When the results load
            Then the empty state message is shown
        `, async () => {
            const user = userEvent.setup({
                advanceTimers: vi.advanceTimersByTimeAsync.bind(vi),
            });
            mockSearchRecipes.mockResolvedValue([]);
            renderHome();
            await waitForRecipes();

            const input = screen.getByPlaceholderText(/search recipes/i);
            await user.type(input, "xyznotfound");
            await waitForRecipes();

            expect(screen.getByText("No recipes found")).toBeDefined();
        });
    });

    describe("Scenario: User filters recipes by tag", () => {
        it(`
            Given trending recipes are loaded
            When the user clicks the "Easy" tag
            Then only recipes with difficulty Easy are shown
        `, async () => {
            renderHome();
            await waitForRecipes();

            fireEvent.click(screen.getByText("Easy"));

            const cards = screen.getAllByTestId("recipe-card");
            expect(cards).toHaveLength(1);
            expect(screen.getByText("Gazpacho")).toBeDefined();
        });

        it(`
            Given the user has selected a tag
            When the user clicks "All"
            Then all recipes are shown again
        `, async () => {
            renderHome();
            await waitForRecipes();

            fireEvent.click(screen.getByText("Easy"));
            fireEvent.click(screen.getByText("All"));

            expect(screen.getAllByTestId("recipe-card")).toHaveLength(3);
        });

        it(`
            Given trending recipes are loaded
            When the user clicks the "Vegan" tag
            Then only recipes tagged as Vegan are shown
        `, async () => {
            renderHome();
            await waitForRecipes();

            fireEvent.click(screen.getByText("Vegan"));

            const cards = screen.getAllByTestId("recipe-card");
            expect(cards).toHaveLength(1);
            expect(screen.getByText("Gazpacho")).toBeDefined();
        });
    });

    describe("Scenario: User sorts recipes by rating", () => {
        it(`
            Given trending recipes are loaded
            When the user clicks "Highest Rating"
            Then recipes are sorted from highest to lowest rating
        `, async () => {
            renderHome();
            await waitForRecipes();

            fireEvent.click(screen.getByText(/Highest Rating/i));

            const cards = screen.getAllByTestId("recipe-card");
            expect(cards[0].textContent).toBe("Fabada");
            expect(cards[1].textContent).toBe("Paella");
            expect(cards[2].textContent).toBe("Gazpacho");
        });

        it(`
            Given trending recipes are loaded
            When the user clicks "Lowest Rating"
            Then recipes are sorted from lowest to highest rating
        `, async () => {
            renderHome();
            await waitForRecipes();

            fireEvent.click(screen.getByText(/Lowest Rating/i));

            const cards = screen.getAllByTestId("recipe-card");
            expect(cards[0].textContent).toBe("Gazpacho");
            expect(cards[1].textContent).toBe("Paella");
            expect(cards[2].textContent).toBe("Fabada");
        });

        it(`
            Given the user has applied a sort
            When the user clicks "Clear Sort"
            Then the Clear Sort button disappears
        `, async () => {
            renderHome();
            await waitForRecipes();

            fireEvent.click(screen.getByText(/Highest Rating/i));
            expect(screen.getByText(/Clear Sort/i)).toBeDefined();

            fireEvent.click(screen.getByText(/Clear Sort/i));
            expect(screen.queryByText(/Clear Sort/i)).toBeNull();
        });

        it(`
            Given no sort is applied
            When the page loads
            Then the "Clear Sort" button is not visible
        `, async () => {
            renderHome();
            await waitForRecipes();

            expect(screen.queryByText(/Clear Sort/i)).toBeNull();
        });
    });

    describe("Scenario: The API fails to load recipes", () => {
        it(`
            Given the API returns an error
            When the page loads
            Then an error message is shown
        `, async () => {
            mockGetTrendingRecipes.mockRejectedValue(
                new Error("Network error"),
            );
            renderHome();
            await waitForRecipes();

            expect(
                screen.getByText("Oops! Something went wrong"),
            ).toBeDefined();
            expect(screen.getByText("Network error")).toBeDefined();
        });

        it(`
            Given an error is shown
            When the user clicks "Try Again"
            Then a new fetch is triggered
        `, async () => {
            mockGetTrendingRecipes
                .mockRejectedValueOnce(new Error("Network error"))
                .mockResolvedValueOnce(TRENDING_RECIPES);

            renderHome();
            await waitForRecipes();
            expect(
                screen.getByText("Oops! Something went wrong"),
            ).toBeDefined();

            fireEvent.click(screen.getByText("Try Again"));
            await waitForRecipes(); // dispara el debounce
            await waitForRecipes(); // espera que el fetch resuelva

            expect(screen.getAllByTestId("recipe-card")).toHaveLength(3);
        });
    });
});
