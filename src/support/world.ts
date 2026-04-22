import { setWorldConstructor, World } from "@cucumber/cucumber";
import { chromium } from "playwright";
import type { Page, Browser } from "playwright";

export class CustomWorld extends World {
    browser!: Browser;
    page!: Page;

    async init() {
        this.browser = await chromium.launch({ headless: false });
        this.page = await this.browser.newPage();
    }

    async close() {
        await this.browser.close();
    }
}

setWorldConstructor(CustomWorld);
