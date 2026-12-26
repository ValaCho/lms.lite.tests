import { expect, type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { CourseCardLocators } from './CourseCardLocators';

export class CourseCard extends BaseComponent {
  static readonly selector = 'article.card';
  private readonly locators: CourseCardLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new CourseCardLocators(root);
  }

  async expectCompletedChapters(count: number): Promise<void> {
    await expect(this.locators.completedChapters).toHaveText(
      new RegExp(`Завершено розділів:\\s*${count}\\s*/\\s*\\d+`),
    );
  }
}
