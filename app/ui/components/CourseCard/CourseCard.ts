import { expect, type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { CourseCardLocators } from './CourseCardLocators';

// One course in the catalog list
export class CourseCard extends BaseComponent {
  static readonly selector = 'article.card';

  private readonly locators: CourseCardLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new CourseCardLocators(root);
  }

  async expectTitle(title: string): Promise<void> {
    await expect(this.locators.titleLink).toHaveText(title);
  }
}
