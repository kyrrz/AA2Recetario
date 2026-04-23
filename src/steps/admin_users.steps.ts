import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";
Given(
    "the following users exist in the system:",
    async function (this: CustomWorld, dataTable) {
        const users = dataTable.hashes().map((u, i) => ({
            id: String(i + 1),
            ...u,
        }));

        await this.page.route("http://localhost:3001/users", async (route) => {
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify(users),
            });
        });
    },
);
Given(
    "the admin is on the admin users page",
    async function (this: CustomWorld) {
        await this.page.goto("http://localhost:5173/admin/users", {
            waitUntil: "networkidle",
        });
        await this.page.getByText("Loading...").waitFor({ state: "hidden" });
    },
);

When(
    "the admin searches for {string}",
    async function (this: CustomWorld, searchTerm: string) {
        const input = this.page.getByPlaceholder(/search by username/i);
        await input.waitFor({ state: "visible" });
        await input.fill(searchTerm);
    },
);
When(
    "the admin clicks the {string} button for user {string}",
    async function (this: CustomWorld, _btn, user) {
        const row = this.page.locator("tr", { hasText: user });
        await row.getByRole("button", { name: /edit/i }).click();
    },
);
Then(
    "only the user {string} should be visible in the table",
    async function (this: CustomWorld, username) {
        await expect(this.page.locator("table")).toContainText(username);
    },
);

Then(
    "the user {string} should not be visible",
    async function (this: CustomWorld, username) {
        await expect(this.page.locator("table")).not.toContainText(username);
    },
);

Then(
    "the admin should be redirected to the edit page for that user",
    async function (this: CustomWorld) {
        await expect(this.page).toHaveURL(/\/admin\/users\/edit\/\d+/);
    },
);
