import { defineConfig } from '@playwright/test';

// Locally we use the installed Google Chrome; CI installs Playwright's Chromium.
const browserChannel = process.env.CI ? undefined : ('chrome' as const);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: browserChannel,
    trace: 'on-first-retry',
    launchOptions: {
      args: process.env.CI ? ['--no-sandbox'] : [],
    },
  },
  webServer: {
    command: 'npm run dev -- --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
