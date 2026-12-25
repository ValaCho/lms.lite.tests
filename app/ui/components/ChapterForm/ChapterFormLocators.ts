import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class ChapterFormLocators {
  readonly titleInput: Locator;
  readonly publishedCheckbox: Locator;

  constructor(root: Locator) {
    this.titleInput = root.locator('input[name="title"]');
    this.publishedCheckbox = root.locator('input[name="published"]');
  }
}
