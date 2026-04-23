import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given(
    "the admin wants to edit a user with id {string} and name {string}",
    async function (this: CustomWorld, id: string, name: string) {
        const user = {
            id,
            username: name,
            email: "test@test.com",
            role: "user",
        };

        await this.page.route(`**/users/${id}`, async (route) => {
            const method = route.request().method();
            if (method === "PATCH" || method === "PUT") {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify({
                        ...user,
                        ...JSON.parse(route.request().postData() || "{}"),
                    }),
                });
            } else {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify(user),
                });
            }
        });
    },
);
Given(
    "the admin is on the edit page for user {string}",
    async function (this: CustomWorld, id) {
        await this.page.goto(`http://localhost:5173/admin/users/edit/${id}`, {
            waitUntil: "networkidle",
        });
        await expect(this.page.getByText("Loading...")).not.toBeVisible();
    },
);

When(
    "the admin changes the username to {string}",
    async function (this: CustomWorld, name) {
        const input = this.page.locator('input[name="username"]');
        await input.fill(name);
    },
);

When(
    "the admin changes the role to {string}",
    async function (this: CustomWorld, role) {
        await this.page
            .locator('select[name="role"]')
            .selectOption(role.toLowerCase());
    },
);

When(
    "the admin clicks the {string} button",
    async function (this: CustomWorld, btn) {
        await this.page.getByRole("button", { name: btn, exact: true }).click();
    },
);

Then(
    "the admin should see a success message or be redirected to the users list",
    async function (this: CustomWorld) {
        await expect(this.page).toHaveURL(/\/admin\/users/);
    },
);
