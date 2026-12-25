import { expect, type Page } from '@playwright/test';
import { CourseForm, type CourseFormData } from '@app/ui/components';
import { StaticPage } from '../StaticPage';
import { AdminCoursesPageLocators } from './AdminCoursesPageLocators';

export class AdminCoursesPage extends StaticPage {
  readonly url = '/admin/courses';

  readonly newCourseForm: CourseForm;

  private readonly locators: AdminCoursesPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new AdminCoursesPageLocators(page);
    this.newCourseForm = new CourseForm(this.locators.newCourseForm);
  }

  async countCourses(): Promise<number> {
    return this.locators.courseLinks.count();
  }

  // Opens the list, creates a course and returns its slug
  async createCourse(data: CourseFormData): Promise<string> {
    await this.open();
    await this.newCourseForm.fill(data);
    await this.newCourseForm.submit();
    return this.waitForCreatedCourse();
  }

  // After creation the site opens the page of the new course
  async waitForCreatedCourse(): Promise<string> {
    await this.page.waitForURL(/\/admin\/courses\/[^/]+$/);
    return new URL(this.page.url()).pathname.split('/').pop()!;
  }

  async expectCoursesCount(count: number): Promise<void> {
    await expect(this.locators.courseLinks).toHaveCount(count);
  }

  async expectCourseListed(title: string): Promise<void> {
    await expect(this.locators.courseLinks.filter({ hasText: title })).toBeVisible();
  }

  async expectCourseNotListed(title: string): Promise<void> {
    await expect(this.locators.courseLinks.filter({ hasText: title })).toHaveCount(0);
  }
}
