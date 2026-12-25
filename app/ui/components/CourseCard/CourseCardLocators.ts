import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class CourseCardLocators {
  readonly titleLink: Locator;

  constructor(root: Locator) {
    this.titleLink = root.locator('h2 a');
  }
}
