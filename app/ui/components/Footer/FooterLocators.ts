import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so roles and visible texts are used.
export class FooterLocators {
  readonly tagline: Locator;

  constructor(root: Locator) {
    this.tagline = root.locator('span').last();
  }
}
