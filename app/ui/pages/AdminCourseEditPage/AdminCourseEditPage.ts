import { expect, type Page } from '@playwright/test';
import { acceptNextDialog } from '@app/utils/dialog';
import {
  ChapterForm,
  CollapsibleSection,
  CourseForm,
  HomeworkSubmission,
  type CourseFormData,
} from '@app/ui/components';
import { BasePage } from '../BasePage';
import { AdminCourseEditPageLocators } from './AdminCourseEditPageLocators';

export class AdminCourseEditPage extends BasePage {
  readonly settingsForm: CourseForm;
  readonly newChapterSection: CollapsibleSection;

  private readonly locators: AdminCourseEditPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new AdminCourseEditPageLocators(page);
    this.settingsForm = new CourseForm(this.locators.settingsForm);
    this.newChapterSection = new CollapsibleSection(this.locators.newChapterSection);
  }

  async openBySlug(slug: string): Promise<void> {
    await this.openPath(this.pathOf(slug));
  }

  async saveSettings(data: CourseFormData): Promise<void> {
    await this.settingsForm.fill(data);
    await this.settingsForm.save();
  }

  // Chapters
  async addChapter(title: string, published: boolean): Promise<void> {
    await this.newChapterSection.expand();

    const chapterForm = new ChapterForm(this.newChapterSection.formRoot);

    await chapterForm.fill({ title, published });
    await chapterForm.submit();

    // After creation the site opens the chapter editor - go back to the course page
    await this.page.waitForURL(/\/chapters\//);
    await this.locators.backToCourseLink.click();
    await this.page.waitForURL((url) => !url.pathname.includes('/chapters/'));
  }

  async openChapter(title: string): Promise<void> {
    await this.locators.chapterLinks.filter({ hasText: title }).click();
    await this.expectUrl(/\/chapters\//);
  }

  async expectChapterListed(title: string): Promise<void> {
    await expect(this.locators.chapterLinks.filter({ hasText: title })).toBeVisible();
  }

  // Homework
  homeworkByStudent(studentName: string): HomeworkSubmission {
    return new HomeworkSubmission(
      this.locators.homeworkSubmissions.filter({
        has: this.page.locator('summary', { hasText: studentName }),
      }),
    );
  }

  // Deletion
  async deleteCourse(): Promise<void> {
    acceptNextDialog(this.page);
    await this.locators.deleteCourseButton.click();
    await this.page.waitForURL(/\/admin\/courses\/?$/);
  }

  // Used for cleanup: the course may already be deleted by the test itself.
  // Existence is checked with an HTTP request (not a page visit), so a deleted course
  // does not leave a 404 in the browser console.
  async deleteCourseIfExists(slug: string): Promise<void> {
    const response = await this.page.request.get(this.pathOf(slug));

    if (response.ok()) {
      await this.openBySlug(slug);
      await this.deleteCourse();
    }
  }

  private pathOf(slug: string): string {
    return `/admin/courses/${slug}`;
  }
}
