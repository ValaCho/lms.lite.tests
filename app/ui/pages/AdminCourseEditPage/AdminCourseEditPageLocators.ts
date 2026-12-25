import type { Locator, Page } from '@playwright/test';
import { CollapsibleSection } from '@app/ui/components';

// The site has no data-test attributes, so ids/classes/names are used.
export class AdminCourseEditPageLocators {
  readonly settingsForm: Locator;
  readonly newChapterSection: Locator;
  readonly chapterLinks: Locator;
  readonly backToCourseLink: Locator;
  readonly homeworkSubmissions: Locator;
  readonly deleteCourseButton: Locator;

  constructor(page: Page) {
    this.settingsForm = page
      .locator('section.panel')
      .filter({ has: page.getByRole('heading', { name: 'Налаштування курсу' }) })
      .locator('form');
    this.newChapterSection = page
      .locator(CollapsibleSection.selector)
      .filter({ has: page.locator('summary', { hasText: 'Новий розділ' }) });
    this.chapterLinks = page.locator('#main a[href*="/chapters/"]');
    // Shown on the chapter page that opens after a chapter is created
    this.backToCourseLink = page.getByRole('link', { name: '← До курсу' });
    this.homeworkSubmissions = page
      .locator('section.panel')
      .filter({ has: page.getByRole('heading', { name: 'Домашні роботи' }) })
      .locator(CollapsibleSection.selector);
    this.deleteCourseButton = page.getByRole('button', { name: 'Видалити курс' });
  }
}
