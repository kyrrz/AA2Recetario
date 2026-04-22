import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

/* ---------------- GIVEN ---------------- */

Given("the user is logged in", async function (this: CustomWorld) {
    const fakeToken = "fake-jwt-token";
    const fakeUser = { id: "1", username: "Pedro", email: "pedro@example.com" };
    await this.page.goto("http://localhost:5173/");
    await this.page.evaluate(
        ({ token, user }) => {
            window.localStorage.clear();
            window.localStorage.setItem("auth_token", token);
            window.localStorage.setItem("user", JSON.stringify(user));
        },
        { token: fakeToken, user: fakeUser },
    );
    await this.page.route(
        "http://localhost:3001/users/profile",
        async (route) => {
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify(fakeUser),
            });
        },
    );
    await this.page.setExtraHTTPHeaders({
        Authorization: `Bearer ${fakeToken}`,
    });
});

Given("the user has no favorite recipes", async function (this: CustomWorld) {
    await this.page.route("http://localhost:3001/favorites", async (route) => {
        await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify([]),
        });
    });
});

Given(
    "the user has favorite recipes with ids:",
    async function (this: CustomWorld, table: DataTable) {
        await this.page.route(
            "http://localhost:3001/favorites",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify([{ recipeId: "1" }]),
                });
            },
        );
    },
);
Given(
    "the API returns recipe details successfully",
    async function (this: CustomWorld) {
        await this.page.route(
            "http://localhost:3001/recipes/**",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify({
                        id: "1",
                        title: "Receta Mock 1",
                        description:
                            "Esta es una descripción larga para evitar el error del slice...",
                        image: "https://via.placeholder.com/150",
                        difficulty: "Easy",
                        tags: ["Pasta"],
                        rating: 5,
                        cookTime: 15,
                        servings: 2,
                    }),
                });
            },
        );
    },
);
Given("the API fails", async function (this: CustomWorld) {
    await this.page.unroute("http://localhost:3001/favorites");
    await this.page.route("http://localhost:3001/favorites", async (route) => {
        await route.fulfill({
            status: 500,
            contentType: "application/json",
            body: JSON.stringify({ message: "Error loading favorite recipes" }),
        });
    });
});

/* ---------------- WHEN ---------------- */

When("the favorites page is loaded", async function (this: CustomWorld) {
    await this.page.goto("http://localhost:5173/favorites", {
        waitUntil: "networkidle",
    });
});

/* ---------------- THEN ---------------- */

Then("{string} is visible", async function (this: CustomWorld, text: string) {
    await expect(this.page.getByText(new RegExp(text, "i"))).toBeVisible({
        timeout: 7000,
    });
});
Then("the recipes are displayed", async function (this: CustomWorld) {
    const recipeTitle = this.page.getByText("Receta Mock 1");
    await recipeTitle.waitFor({ state: "visible", timeout: 10000 });
    await expect(recipeTitle).toBeVisible();
});
Then(
    "the error message {string} is shown",
    async function (this: CustomWorld, message: string) {
        const errorLocator = this.page.getByText(new RegExp(message, "i"));
        this.parameters.timeout = 10000;
        await errorLocator.waitFor({ state: "visible", timeout: 8000 });
        /*console.log(
            "HTML del Main:",
            await this.page.locator("main").innerHTML(),
        );
       */
        await expect(errorLocator).toBeVisible();
    },
);
