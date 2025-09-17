import { defineConfig, devices } from '@playwright/test';
import { ENV } from './e2e/utils/env';

export default defineConfig({
  testDir: './e2e/tests',
  fullyParallel: false,        // disable parallel runs
  workers: 1,                  // ✅ only 1 worker → single browser instance
  use: {
    baseURL: ENV.BASE_URL,
    headless: process.env.CI ? true : false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },  // ✅ only Chromium
    },
  ],
  reporter: [
    ['list'],                    // console output
    ['allure-playwright'],       // ✅ Allure results
  ],
});
