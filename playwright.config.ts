import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    testDir: './tests',
    timeout: 30 * 1000,
    expect: {
        timeout: 5 * 1000
    },
    fullyParallel: true,
    workers: process.env.CI ? 1 : undefined,
    retries: process.env.CI ? 2 : 0,
    forbidOnly: !!process.env.CI,
    reporter: process.env.CI
        ? [
            ['list'],
            ['./reporters/SafeHtmlReporter.ts'],
        ]
        : [
            ['html', { open: 'never' }],
            ['list'],
        ],
    use: {
        baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
        actionTimeout: 10 * 1000,
        navigationTimeout: 15 * 1000
    },
    projects: [
        { name: 'unit', testDir: './tests/unit'},
        { name: 'chromium', testIgnore: '**/unit/**', use: { ...devices['Desktop Chrome'] } },
        { name: 'firefox', testIgnore: '**/unit/**', use: { ...devices['Desktop Firefox'] } },
        { name: 'webkit', testIgnore: '**/unit/**', use: { ...devices['Desktop Safari'] } },
    ]
});
