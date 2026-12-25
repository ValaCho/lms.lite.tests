import type { Page } from '@playwright/test';

export function acceptNextDialog(page: Page): void {
  page.once('dialog', (dialog) => dialog.accept());
}
