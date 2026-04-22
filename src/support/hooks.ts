import { Before, After } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

Before(async function (this: CustomWorld) {
    await this.init();
    await this.page.unrouteAll();
});

After(async function (this: CustomWorld) {
    await this.close();
});
