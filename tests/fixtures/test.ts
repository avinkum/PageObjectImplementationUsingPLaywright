import { ExamplePage, HomePage } from 'src/pages';

import base, { expect as baseExpect } from '@playwright/test';

type MyFixtures = {
    homePage: HomePage;
    examplePage: ExamplePage;
};

export const test = base.extend<MyFixtures>({
    homePage: async ({page}, use) => {
        await use(new HomePage(page));
    },

    examplePage: async ({page}, use) => {
        await use(new ExamplePage(page));
    },
});

export const expect = baseExpect;

export default test;
