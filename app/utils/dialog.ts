import type { Page } from '@playwright/test';

// Call before the action that opens a native confirm()
export function acceptNextDialog(page: Page): void {
  page.once('dialog', (dialog) => dialog.accept());
}
