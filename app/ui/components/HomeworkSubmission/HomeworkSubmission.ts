import type { Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { CollapsibleSection } from '../CollapsibleSection/CollapsibleSection';
import type { ReviewDecision } from './HomeworkSubmission.types';
import { HomeworkSubmissionLocators } from './HomeworkSubmissionLocators';

// Homework of one student on the admin course page; the summary shows the student, chapter and status
export class HomeworkSubmission extends BaseComponent {
  private readonly section: CollapsibleSection;
  private readonly locators: HomeworkSubmissionLocators;

  constructor(root: Locator) {
    super(root);
    this.section = new CollapsibleSection(root);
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
