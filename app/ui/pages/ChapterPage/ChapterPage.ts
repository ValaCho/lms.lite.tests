import { expect, type Page } from '@playwright/test';
import { captureApiCall, type ApiCall } from '@app/utils/apiCall';
import { expectFieldInvalid, type ValidityKind } from '@app/utils/validation';
import { ExerciseCard } from '@app/ui/components';
import { BasePage } from '../BasePage';
import type { ChapterTab } from './ChapterPage.types';
import { ChapterPageLocators } from './ChapterPageLocators';

export class ChapterPage extends BasePage {
  private readonly locators: ChapterPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new ChapterPageLocators(page);
  }

  async selectTab(name: ChapterTab): Promise<void> {
    await this.locators.tabs.filter({ hasText: name }).click();
  }

  async expectTabSelected(name: ChapterTab): Promise<void> {
    await expect(this.locators.tabs.filter({ hasText: name })).toHaveAttribute('aria-selected', 'true');
  }

  async markAsRead(): Promise<void> {
    await this.locators.markAsReadButton.click();
    await expect(this.locators.unmarkAsReadButton).toBeVisible();
  }

  async expectNotesHeading(heading: string): Promise<void> {
    await expect(this.locators.tabPanel.getByRole('heading', { name: heading })).toBeVisible();
  }

  exerciseByTitle(title: string): ExerciseCard {
    return new ExerciseCard(
      this.locators.exerciseCards.filter({ has: this.page.getByRole('heading', { name: title }) }),
    );
  }

  async submitHomework(answer: string): Promise<void> {
    await this.locators.homeworkInput.fill(answer);
    await this.locators.submitHomeworkButton.click();
  }

  async submitHomeworkAndCaptureApiCall(answer: string): Promise<ApiCall> {
    return captureApiCall(this.page, '/homework', () => this.submitHomework(answer));
  }

  async expectHomeworkFormVisible(): Promise<void> {
    await expect(this.locators.homeworkInput).toBeVisible();
  }

  async expectHomeworkInvalid(kind: ValidityKind): Promise<void> {
    await expectFieldInvalid(this.locators.homeworkInput, kind);
  }

  async expectHomeworkStatus(status: string): Promise<void> {
    await expect(this.locators.homeworkStatus).toHaveText(status);
  }

  async expectHomeworkNotSubmitted(): Promise<void> {
    await expect(this.locators.homeworkStatus).toHaveCount(0);
  }
}
