import { Given, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given(
    "the API is ready to handle requests",
    async function (this: CustomWorld) {
        await this.page.goto("http://localhost:5173/");
    },
);

Given(
    "the user is logged in as an {string}",
    async function (this: CustomWorld, role: string) {
        await this.page.route(
            "http://localhost:3001/users/profile",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify({
                        id: "1",
                        username: "AdminTest",
                        email: "admin@test.com",
                        role: role.toLowerCase(),
                    }),
                });
            },
        );

        await this.page.route(
            "http://localhost:3001/favorites",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify([]),
                });
            },
        );

        await this.page.addInitScript(() => {
            window.localStorage.setItem("auth_token", "fake-token-admin");
            window.localStorage.setItem("token", "fake-token-admin");
        });
    },
);
Given(
    "the user is logged in as a {string}",
    async function (this: CustomWorld, role: string) {
        await this.page.route(
            "http://localhost:3001/users/profile",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify({
                        id: "1",
                        username: "AdminTest",
                        email: "admin@test.com",
                        role: role.toLowerCase(),
                    }),
                });
            },
        );

        await this.page.route(
            "http://localhost:3001/favorites",
            async (route) => {
                await route.fulfill({
                    status: 200,
                    contentType: "application/json",
                    body: JSON.stringify([]),
                });
            },
        );
        await this.page.evaluate(
            ({ token, user }) => {
                window.localStorage.setItem("auth_token", token);
                window.localStorage.setItem("user", JSON.stringify(user));
            },
            { token: "fake-jwt-token", user: { id: "5", role: "admin" } },
        );

        await this.page.addInitScript(() => {
            window.localStorage.setItem("auth_token", "fake-token-admin");
            window.localStorage.setItem("token", "fake-token-admin");
        });
    },
);
Then(
    "an alert should say {string}",
    async function (this: CustomWorld, message: string) {
        this.page.on("dialog", async (dialog) => {
            expect(dialog.message()).toBe(message);
        });
    },
);
