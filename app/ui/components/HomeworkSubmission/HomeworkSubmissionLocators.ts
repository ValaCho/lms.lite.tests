import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class HomeworkSubmissionLocators {
  readonly decisionSelect: Locator;
  readonly saveReviewButton: Locator;

  constructor(root: Locator) {
    this.decisionSelect = root.locator('select[name="status"]');
    this.saveReviewButton = root.getByRole('button', { name: 'Зберегти перевірку' });
  }
}
