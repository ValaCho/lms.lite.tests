import { test as base, expect, type BrowserContext } from '@playwright/test';

export type ConsoleFixtures = {
  allowedConsoleErrors: RegExp | null;

  consoleErrors: string[];
};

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
