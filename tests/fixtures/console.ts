import { test as base, expect, type BrowserContext } from '@playwright/test';

export type ConsoleFixtures = {
  // Console errors that are expected in a spec, e.g. test.use({ allowedConsoleErrors: /status of 401/ }).
  // One RegExp, not an array: Playwright reads an array in test.use() as [value, fixture options].
  allowedConsoleErrors: RegExp | null;
  // Collects console errors and uncaught page errors; the test fails if unexpected ones appear
  consoleErrors: string[];
};

// Listens to every page of the context. A fixture that opens its own context must call it too,
// otherwise the errors of that context are lost.
export function collectConsoleErrors(context: BrowserContext, errors: string[]): void {
  context.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console.error: ${message.text()}`);
  });
  context.on('weberror', (webError) => errors.push(`pageerror: ${webError.error().message}`));
}

export const test = base.extend<ConsoleFixtures>({
  allowedConsoleErrors: [null, { option: true }],

  consoleErrors: [
    async ({ context, allowedConsoleErrors }, use, testInfo) => {
      const errors: string[] = [];

      collectConsoleErrors(context, errors);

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
