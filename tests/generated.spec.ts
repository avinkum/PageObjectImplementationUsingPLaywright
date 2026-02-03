import { ExamplePage, HomePage } from 'src/pages';

import { test } from './fixtures/baseTest';

test('mocked playwright homepage (generated)', async ({homePage}) => {
    await homePage.mock();
    await homePage.goto();
    await homePage.expectTitle(/Playwright/);
});

test('mocked example.com flow', async ({examplePage}) => {
    await examplePage.mock();
    await examplePage.goto();
    await examplePage.expectLinkText('Next');
});
