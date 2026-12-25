import type { Locator } from '@playwright/test';

export class HomeworkSubmissionLocators {
  readonly decisionSelect: Locator;
  readonly saveReviewButton: Locator;

  constructor(root: Locator) {
    this.decisionSelect = root.locator('select[name="status"]');
    this.saveReviewButton = root.getByRole('button', { name: 'Зберегти перевірку' });
  }
}
