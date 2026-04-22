import {
    setWorldConstructor,
    Before,
    After,
    setDefaultTimeout,
} from "@cucumber/cucumber";

import { cleanup } from "@testing-library/react";

setDefaultTimeout(10 * 1000);


class CustomWorld {
    constructor() {
    }
}

setWorldConstructor(CustomWorld);

Before(() => {
});

After(() => {
    cleanup(); 
});
