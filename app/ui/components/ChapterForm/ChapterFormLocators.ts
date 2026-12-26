import type { Locator } from '@playwright/test';

export class ChapterFormLocators {
  readonly titleInput: Locator;
  readonly publishedCheckbox: Locator;

  constructor(root: Locator) {
    this.titleInput = root.locator('input[name="title"]');
    this.publishedCheckbox = root.locator('input[name="published"]');
  }
}
