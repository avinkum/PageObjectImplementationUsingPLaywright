import { expect, Page } from '@playwright/test';

import { BasePage } from './base.page';

export class HomePage extends BasePage {
    readonly url = 'https://playwright.dev/';

    constructor(page: Page) {
        super(page);
    }

    async mock() {
        await this.routeFulfill(
            this.url,
            '<html><head><title>Playwright — Mocked</title></head><body>OK</body></html>',
        );
    }

    async goto() {
        await this.gotoUrl(this.url);
    }

    async expectTitle(re = /Playwright/) {
        await expect(this.page).toHaveTitle(re);
    }
}
