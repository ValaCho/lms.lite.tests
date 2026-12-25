import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class CourseProgressCardLocators {
  readonly completedChapters: Locator;

  constructor(root: Locator) {
    this.completedChapters = root.locator('p.muted');
  }
}
