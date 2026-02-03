import { Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async routeFulfill(
        url: string,
        body: string,
        status = 200,
        contentType = 'text/html',
    ) {
        await this.page.route(url, (route) =>
            route.fulfill({status, contentType, body}),
        );
    }

    async gotoUrl(url: string) {
        await this.page.goto(url);
    }
}
