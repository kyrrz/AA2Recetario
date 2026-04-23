import { When, Then, Given } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given(
    "the admin is on the admin dashboard",
    async function (this: CustomWorld) {
        await this.page.goto("http://localhost:5173/admin");
    },
);

When(
    "the admin clicks on the {string} card",
    async function (this: CustomWorld, cardName: string) {
        const card = this.page.getByLabel(cardName);
        await card.click();
    },
);

Then(
    "the admin should see a list of recipes",
    async function (this: CustomWorld) {
        await expect(this.page).toHaveURL(/.*\/admin\/recipes/);
        const table = this.page.locator("table");
        await expect(table).toBeVisible({ timeout: 5000 });
    },
);
Then(
    "the admin should see a list of users",
    async function (this: CustomWorld) {
        await expect(this.page).toHaveURL(/.*\/admin\/users/);
        const table = this.page
            .locator("h1")
            .filter({ hasText: "Manage Users" });
        await expect(table).toBeVisible({ timeout: 5000 });
    },
);

Then(
    "the {string} button should not be visible",
    async function (this: CustomWorld, btnText: string) {
        const button = this.page.getByRole("button", { name: btnText });
        await expect(button).toBeHidden();
    },
);
