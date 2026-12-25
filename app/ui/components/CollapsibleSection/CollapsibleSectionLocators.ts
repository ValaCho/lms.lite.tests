import type { Locator } from '@playwright/test';

export class CollapsibleSectionLocators {
  readonly summary: Locator;
  readonly contentForm: Locator;

  constructor(root: Locator) {
    this.summary = root.locator('summary');
    this.contentForm = root.locator('form').first();
  }
}
