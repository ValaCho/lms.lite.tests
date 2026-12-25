import { expect, type Locator } from '@playwright/test';

// Every locator of a component is built from its root, never from the page
export abstract class BaseComponent {
  constructor(protected readonly root: Locator) {}

  async expectVisible(): Promise<void> {
    await expect(this.root).toBeVisible();
  }

  async expectAbsent(): Promise<void> {
    await expect(this.root).toHaveCount(0);
  }
}
