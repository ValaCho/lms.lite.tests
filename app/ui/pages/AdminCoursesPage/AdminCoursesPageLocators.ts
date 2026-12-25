import type { Locator, Page } from '@playwright/test';

export class AdminCoursesPageLocators {
  readonly newCourseForm: Locator;
  readonly courseLinks: Locator;

  constructor(page: Page) {
    this.newCourseForm = page
      .locator('section.panel')
      .filter({ has: page.getByRole('heading', { name: 'Новий курс', exact: true }) })
      .locator('form');
    this.courseLinks = page.locator('#main a[href^="/admin/courses/"]');
  }
}
