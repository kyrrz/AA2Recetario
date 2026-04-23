import { When, Then, Given } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given("the user is on the home page", async function (this: CustomWorld) {
    await this.page.route("**/recipes**", async (route) => {
        console.log("MOCK RECETAS ACTIVADO: ", route.request().url());
        await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify([
                {
                    id: "654959",
                    title: "Pizza Margherita",
                    description: "Clásica pizza para el test",
                    image: "https://via.placeholder.com/150",
                    cookTime: 30,
                    prepTime: 10,
                    servings: 4,
                    rating: 5,
                    difficulty: "Easy",
                    ingredients: [],
                    instructions: [],
                    tags: ["Pizza"],
                },
            ]),
        });
    });

    await this.page.goto("http://localhost:5173/");
});
When(
    "the user searches for {string}",
    async function (this: CustomWorld, query: string) {
        const searchInput = this.page.getByPlaceholder(/Search recipes/i);
        await searchInput.waitFor({ state: "visible" });
        await searchInput.fill(query);
    },
);

Then(
    "the recipes should be filtered by {string}",
    async function (this: CustomWorld, query: string) {
        await expect(this.page.getByText("Pizza Margherita")).toBeVisible();
        await expect(this.page.getByText("Beef Burger")).not.toBeVisible();
    },
);

When(
    "the user navigates to {string}",
    async function (this: CustomWorld, path: string) {
        await this.page.goto("http://localhost:5173/");
        await this.page.evaluate(() => localStorage.clear()); 
        await this.page.goto(`http://localhost:5173${path}`);
    },
);
Then(
    "the 404 error page should be displayed",
    async function (this: CustomWorld) {
        const h1 = this.page.locator("h1");
        await expect(h1).toHaveText("404", { timeout: 10000 });
    },
);

Then(
    "a {string} link should be available",
    async function (this: CustomWorld, linkText: string) {
        const link = this.page.getByRole("link", { name: linkText });
        await expect(link).toBeVisible();
    },
);
