import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given(
    "the following recipes exist in the admin panel:",
    async function (this: CustomWorld, table: DataTable) {
        const rows: Record<string, string>[] = table.hashes();

        const recipes = rows.map((r, i) => ({
            id: String(i + 1),
            title: r.title,
            servings: Number(r.servings ?? 4),
            rating: Number(r.rating ?? 0),
        }));

        await this.page.route(
            "http://localhost:3001/recipes",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify(recipes),
                });
            },
        );

        await this.page.route(
            "http://localhost:3001/recipes/**",
            async (route) => {
                const url = route.request().url();
                const id = url.split("/").pop();
                const recipe = recipes.find((r) => r.id === id);
                await route.fulfill({
                    status: recipe ? 200 : 404,
                    contentType: "application/json",
                    body: JSON.stringify(recipe ?? { message: "Not found" }),
                });
            },
        );
    },
);

Given(
    "the admin is on the admin recipes page",
    async function (this: CustomWorld) {
        await this.page.goto("http://localhost:5173/admin/recipes", {
            waitUntil: "networkidle",
        });
        await this.page
            .getByText("Loading recipes...")
            .waitFor({ state: "hidden", timeout: 10000 });
    },
);

When(
    "the admin types {string} into the search box",
    async function (this: CustomWorld, searchTerm: string) {
        const input = this.page.getByPlaceholder(/search/i);
        await input.waitFor({ state: "visible", timeout: 10000 });
        await input.fill(searchTerm);
        await this.page.waitForTimeout(300);
    },
);

When(
    "the admin clicks the {string} button for the recipe {string}",
    async function (this: CustomWorld, action: string, title: string) {
        const row = this.page.locator("tr", { hasText: title });
        await row.waitFor({ state: "visible", timeout: 10000 });
        const button = row.getByRole("button", {
            name: new RegExp(action, "i"),
        });
        await button.waitFor({ state: "visible", timeout: 5000 });
        await button.click();
    },
);

When(
    "the admin clicks on the {string} header to sort",
    async function (this: CustomWorld, header: string) {
        const btn = this.page.getByRole("button", { name: /Sort Rating/i });
        await btn.click(); 
        await btn.click(); 
    },
);
Then(
    "the table should show {string}",
    async function (this: CustomWorld, text: string) {
        await expect(this.page.getByText(text)).toBeVisible({ timeout: 7000 });
    },
);

Then(
    "the table should not show {string}",
    async function (this: CustomWorld, text: string) {
        await expect(this.page.getByText(text)).not.toBeVisible({
            timeout: 7000,
        });
    },
);

Then(
    "the recipe {string} should disappear from the list",
    async function (this: CustomWorld, title: string) {
        await expect(this.page.getByText(title)).not.toBeVisible({
            timeout: 7000,
        });
    },
);

Then(
    "the {string} recipe should appear before {string}",
    async function (this: CustomWorld, a: string, b: string) {
        await this.page
            .locator("tr", { hasText: a })
            .waitFor({ state: "visible", timeout: 10000 });
        const text = await this.page.locator("table").innerText();
        expect(text.indexOf(a)).toBeLessThan(text.indexOf(b));
    },
);
