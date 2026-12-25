import { expect, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { CoursePageLocators } from './CoursePageLocators';

export class CoursePage extends BasePage {
  url = '/courses';

  private readonly locators: CoursePageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new CoursePageLocators(page);
  }

  async openBySlug(slug: string): Promise<void> {
    await this.openPath(`${this.url}/${slug}`);
  }

  async enroll(): Promise<void> {
    await this.locators.enrollButton.click();
    await expect(this.locators.startLearningLink).toBeVisible();
  }

  // Opens the first chapter
  async startLearning(): Promise<void> {
    await this.locators.startLearningLink.click();
    await this.expectUrl(/\/learn\//);
  }

  async expectTitle(title: string): Promise<void> {
    await expect(this.locators.title).toHaveText(title);
  }

  async expectChapterListed(title: string): Promise<void> {
    await expect(this.locators.chapters.filter({ hasText: title })).toBeVisible();
  }

  async expectChapterNotListed(title: string): Promise<void> {
    await expect(this.locators.chapters.filter({ hasText: title })).toHaveCount(0);
  }

  // Markdown became a real heading and its source ("## ...") is not shown
  async expectDescriptionHeading(heading: string): Promise<void> {
    await expect(this.locators.description.getByRole('heading', { name: heading })).toBeVisible();
    await expect(this.locators.description).not.toContainText('##');
  }
}
