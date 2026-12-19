// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 40 * 1000,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],             // Keeps your default Playwright HTML report
    ['line'],             // Prints test progress line-by-line in the terminal
    ['allure-playwright'] // Generates the Allure results folder
  ],
  use: {
    trace: 'on-first-retry',
  },  

  projects: [
    {
      name: 'chromium',
      use: {
        // Remove ...devices['Desktop Chrome'] because it forces a fixed viewport
        // and a headless default that breaks maximize.

        // Must be headed for the window to actually maximize
        headless: false,

        // Disable fixed viewport so the OS window size applies
        viewport: null,

        // Launch the browser maximized
        launchOptions: {
          args: ['--start-maximized'],
        },

        screenshot: 'on',
        video: 'on',
        trace: 'on',
      },
    },
  ],
});