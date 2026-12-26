import type { Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { DetailsSection } from '../DetailsSection/DetailsSection';
import type { ReviewDecision } from './HomeworkSubmission.types';
import { HomeworkSubmissionLocators } from './HomeworkSubmissionLocators';

export class HomeworkSubmission extends BaseComponent {
  private readonly section: DetailsSection;
  private readonly locators: HomeworkSubmissionLocators;

  constructor(root: Locator) {
    super(root);
    this.section = new DetailsSection(root);
    this.locators = new HomeworkSubmissionLocators(root);
  }

  async review(decision: ReviewDecision): Promise<void> {
    await this.section.expand();
    await this.locators.decisionSelect.selectOption({ label: decision });
    await this.locators.saveReviewButton.click();
  }

  async expectStatus(status: string): Promise<void> {
    await this.section.expectSummary(status);
  }
}
