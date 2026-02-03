import { expect, test } from './fixtures/baseTest';

test('homepage has Playwright in title', async ({homePage}) => {
    await homePage.mock();
    await homePage.goto();
    await homePage.expectTitle(/Playwright/);
});
