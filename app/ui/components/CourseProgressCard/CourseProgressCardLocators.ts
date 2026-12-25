import type { Locator } from '@playwright/test';

export class CourseProgressCardLocators {
  readonly completedChapters: Locator;

  constructor(root: Locator) {
    this.completedChapters = root.locator('p.muted');
  }
}
