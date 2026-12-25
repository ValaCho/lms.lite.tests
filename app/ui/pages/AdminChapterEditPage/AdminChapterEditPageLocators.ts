import type { Locator, Page } from '@playwright/test';
import { CollapsibleSection } from '@app/ui/components';

// The site has no data-test attributes, so ids/classes/names are used.
export class AdminChapterEditPageLocators {
  readonly previewLink: Locator;
  readonly exercisesHeading: Locator;
  readonly exerciseSections: Locator;

  constructor(page: Page) {
    this.previewLink = page.getByRole('link', { name: 'Переглянути розділ' });
    this.exercisesHeading = page.getByRole('heading', { name: /^Вправи/ });
    // Existing exercises and the "Нова вправа" block
    this.exerciseSections = page.locator(CollapsibleSection.selector);
  }
}
