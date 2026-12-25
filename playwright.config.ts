import { defineConfig, devices } from '@playwright/test';
import { env } from './app/config/env';

const isCI = !!process.env.CI;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  // Tests in one file run sequentially, different files run in parallel
  fullyParallel: false,
  workers: 2,
  // Fail the build on CI if test.only was left in the source code
  forbidOnly: isCI,
  // Retry on CI only
  retries: isCI ? 2 : 0,

  timeout: 30_000,
  expect: { timeout: 5_000 },

  reporter: [
    [isCI ? 'github' : 'list'],
    // Console-error reports are attached here (see tests/fixtures/console.ts).
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: env.BASEURL,
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    // Logs in through the API and saves the sessions to .auth/
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      testIgnore: /.*\.setup\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'search',
      testIgnore: /.*\.setup\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
