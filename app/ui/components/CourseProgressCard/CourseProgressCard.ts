import { expect, type Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { CourseProgressCardLocators } from './CourseProgressCardLocators';

// One course on the dashboard with the student's progress
export class CourseProgressCard extends BaseComponent {
  static readonly selector = 'article.card';

  private readonly locators: CourseProgressCardLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new CourseProgressCardLocators(root);
  }

  async expectCompletedChapters(count: number): Promise<void> {
    await expect(this.locators.completedChapters).toHaveText(
      new RegExp(`Завершено розділів:\\s*${count}\\s*/\\s*\\d+`),
    );
  }
}
