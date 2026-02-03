import { expect, Page } from '@playwright/test';

import { BasePage } from './base.page';

export class ExamplePage extends BasePage {
    readonly url = 'https://example.com/';

    constructor(page: Page) {
        super(page);
    }

    async mock() {
        await this.routeFulfill(
            this.url,
            '<html><head><title>Example Domain</title></head><body><a href="/next">Next</a></body></html>',
        );
    }

    async goto() {
        await this.gotoUrl(this.url);
    }

    async expectLinkText(text: string) {
        await expect(this.page.locator('a')).toHaveText(text);
    }
}
