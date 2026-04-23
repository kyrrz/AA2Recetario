import {
    setWorldConstructor,
    World,
    setDefaultTimeout,
} from "@cucumber/cucumber";
import { chromium } from "playwright";
import type { Page, Browser, BrowserContext } from "playwright";

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;

    mocks: {
        users?: any[];
        recipes?: any[];
    } = {};

    async init() {
        this.browser = await chromium.launch({ headless: false });
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
    }

    async close() {
        await this.browser.close();
        await this.context.unrouteAll();
    }
}

setWorldConstructor(CustomWorld);
setDefaultTimeout(60 * 1000);
