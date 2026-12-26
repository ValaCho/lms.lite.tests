import type { Locator } from '@playwright/test';

export class CourseFormLocators {
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly categoryInput: Locator;
  readonly publishedCheckbox: Locator;

  constructor(root: Locator) {
    this.titleInput = root.locator('input[name="title"]');
    this.descriptionInput = root.locator('textarea[name="description"]');
    this.categoryInput = root.locator('input[name="category"]');
    this.publishedCheckbox = root.locator('input[name="published"]');
  }
}
