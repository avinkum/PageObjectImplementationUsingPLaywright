import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: 'tests',
    timeout: 30 * 1000,
    expect: {timeout: 5000},
    fullyParallel: true,
    retries: 0,
    reporter: [
        ['list'],
        ['html', {open: 'never', outputFolder: 'playwright-report'}],
    ],
    use: {
        headless: true,
        viewport: {width: 1280, height: 720},
        actionTimeout: 0,
        ignoreHTTPSErrors: true,
        // Artifact settings: capture screenshots, videos and traces on failure
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
    },
    outputDir: 'test-results',
    projects: [
        {name: 'chromium', use: {...devices['Desktop Chrome']}},
        {name: 'firefox', use: {...devices['Desktop Firefox']}},
        {name: 'webkit', use: {...devices['Desktop Safari']}},
    ],
});
