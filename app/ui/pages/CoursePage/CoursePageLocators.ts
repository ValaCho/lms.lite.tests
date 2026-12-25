import type { Locator, Page } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class CoursePageLocators {
  readonly title: Locator;
  readonly description: Locator;
  readonly chapters: Locator;
  readonly enrollButton: Locator;
  readonly startLearningLink: Locator;

  constructor(page: Page) {
    this.title = page.locator('#main h1');
    this.description = page.locator('#main .prose');
    this.chapters = page.locator('#main ol.list > li');
    this.enrollButton = page.getByRole('button', { name: 'Записатися на курс' });
    this.startLearningLink = page.getByRole('link', { name: 'Перейти до навчання' });
  }
}
