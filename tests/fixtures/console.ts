import { test as base, expect } from '@playwright/test';

export type ConsoleFixtures = {
  // Console errors that are expected in a spec, e.g. test.use({ allowedConsoleErrors: /status of 401/ }).
  // One RegExp, not an array: Playwright reads an array in test.use() as [value, fixture options].
  allowedConsoleErrors: RegExp | null;
  // Collects console errors and uncaught page errors; the test fails if unexpected ones appear
  consoleErrors: string[];
};

export const test = base.extend<ConsoleFixtures>({
  allowedConsoleErrors: [null, { option: true }],

  consoleErrors: [
    async ({ page, allowedConsoleErrors }, use, testInfo) => {
      const errors: string[] = [];

      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console.error: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));

      await use(errors);

      const unexpected = errors.filter((error) => !allowedConsoleErrors?.test(error));

      if (errors.length > 0) {
        await testInfo.attach('console-errors', { body: errors.join('\n'), contentType: 'text/plain' });
      }

      expect(unexpected, 'Unexpected errors in the browser console').toEqual([]);
    },
    { auto: true },
  ],
});
