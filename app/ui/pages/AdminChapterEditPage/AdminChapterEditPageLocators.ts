import type { Locator, Page } from '@playwright/test';
import { CollapsibleSection } from '../../components';

// The site has no data-test attributes, so ids/classes/names are used.
export class AdminChapterEditPageLocators {
  readonly contentForm: Locator;
  readonly previewLink: Locator;
  readonly exercisesHeading: Locator;
  readonly exerciseSections: Locator;

  constructor(page: Page) {
    this.contentForm = page
      .locator('section.panel')
      .filter({ has: page.getByRole('heading', { name: 'Матеріали розділу' }) })
      .locator('form');
    this.previewLink = page.getByRole('link', { name: 'Переглянути розділ' });
    this.exercisesHeading = page.getByRole('heading', { name: /^Вправи/ });
    // Existing exercises and the "Нова вправа" block
    this.exerciseSections = page.locator(CollapsibleSection.selector);
  }
}
