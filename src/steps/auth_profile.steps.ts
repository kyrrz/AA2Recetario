import { When, Then, Given } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";
Given("the user is on the profile page", async function (this: CustomWorld) {
    await this.page.goto("http://localhost:5173/me");
});

When(
    "the user enters the admin secret {string}",
    async function (this: CustomWorld, secret: string) {
        await this.page.fill(
            'input[placeholder="Enter admin password"]',
            secret,
        );
    },
);

When(
    "the user registers with email {string}, username {string} and password {string}",
    async function (
        this: CustomWorld,
        email: string,
        username: string,
        pass: string,
    ) {
        await this.page.goto("http://localhost:5173/register");
        await this.page.getByPlaceholder("Username").fill(username);
        await this.page.getByPlaceholder("Email").fill(email);

        await this.page
            .getByPlaceholder("Password", { exact: true })
            .fill(pass);
        await this.page.getByPlaceholder("Confirm Password").fill(pass);
        await this.page.getByRole("button", { name: "Register" }).click();
    },
);
When(
    "the user logs in with email {string} and password {string}",
    async function (this: CustomWorld, email: string, pass: string) {
        await this.page.goto("http://localhost:5173/login");
        await this.page.getByPlaceholder("Email").fill(email);
        await this.page.getByPlaceholder("Password").fill(pass);
        await this.page.getByRole("button", { name: "Login" }).click();
    },
);
When(
    'clicks the "Upgrade to Admin" button',
    async function (this: CustomWorld) {
        await this.page.route("**/users/*", async (route) => {
            const request = route.request();
            if (request.method() === "PUT" || request.method() === "PATCH") {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify({
                        id: "1",
                        username: "AdminTest",
                        role: "admin",
                        email: "admin@test.com",
                    }),
                });
            } else {
                await route.continue();
            }
        });

        const upgradeButton = this.page.getByRole("button", {
            name: "Upgrade to Admin",
        });
        await upgradeButton.click();
    },
);
Then(
    "the user should see their profile page",
    async function (this: CustomWorld) {
        await expect(this.page).toHaveURL(/.*\/me/);
    },
);

Then(
    "the username {string} should be displayed",
    async function (this: CustomWorld, username: string) {
        const userText = this.page.getByRole("main").getByText(username);
        await expect(userText).toBeVisible();
    },
);
Then(
    "the profile should reflect the new role",
    async function (this: CustomWorld) {
        const roleLocator = this.page.getByLabel("Role");
        await expect(roleLocator).toHaveText("admin", { timeout: 10000 });
    },
);
