import type { Locator, Page } from '@playwright/test';
import { ExerciseCard } from '@app/ui/components';

// The site has no data-test attributes, so ids/classes/names are used.
export class ChapterPageLocators {
  readonly tabs: Locator;
  readonly tabPanel: Locator;
  readonly exerciseCards: Locator;
  readonly markAsReadButton: Locator;
  readonly unmarkAsReadButton: Locator;
  readonly homeworkInput: Locator;
  readonly submitHomeworkButton: Locator;
  readonly homeworkStatus: Locator;

  constructor(page: Page) {
    this.tabs = page.getByRole('tab');
    this.tabPanel = page.getByRole('tabpanel');
    // List of exercises; one exercise = one ExerciseCard instance (built in the page method).
    this.exerciseCards = this.tabPanel.locator(ExerciseCard.selector);
    this.markAsReadButton = page.getByRole('button', { name: 'Позначити як прочитане' });
    this.unmarkAsReadButton = page.getByRole('button', { name: 'Скасувати позначку прочитання' });
    this.homeworkInput = page.locator('textarea[name="content"]');
    this.submitHomeworkButton = page.getByRole('button', { name: 'Надіслати роботу' });
    this.homeworkStatus = this.tabPanel.locator('.panel strong');
  }
}
