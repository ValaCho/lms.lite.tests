import { expect, type Locator } from '@playwright/test';
import { captureApiCall, type ApiCall } from '../../../utils/apiCall';
import { BaseComponent } from '../BaseComponent';
import { ExerciseCardLocators } from './ExerciseCardLocators';

// One exercise (quiz or code) on the exercises tab of a chapter
export class ExerciseCard extends BaseComponent {
  static readonly selector = 'article.panel';

  private readonly locators: ExerciseCardLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new ExerciseCardLocators(root);
  }

  // Quiz
  async chooseAnswer(label: string): Promise<void> {
    await this.root.getByLabel(label).check();
  }

  async checkAnswer(): Promise<void> {
    await this.locators.checkAnswerButton.click();
  }

  async checkAnswerAndCaptureApiCall(): Promise<ApiCall> {
    return captureApiCall(this.root.page(), '/attempt', () => this.checkAnswer());
  }

  async expectQuizOptionsCount(count: number): Promise<void> {
    await expect(this.locators.quizOptions).toHaveCount(count);
  }

  async expectCheckAnswerDisabled(): Promise<void> {
    await expect(this.locators.checkAnswerButton).toBeDisabled();
  }

  async expectCheckAnswerEnabled(): Promise<void> {
    await expect(this.locators.checkAnswerButton).toBeEnabled();
  }

  async expectAnswerCorrect(): Promise<void> {
    await expect(this.locators.result).toHaveText('✓ Правильно!');
  }

  // Code
  async runCode(code: string): Promise<void> {
    await this.locators.codeEditor.fill(code);
    await this.locators.runTestsButton.click();
  }

  async expectCode(code: string): Promise<void> {
    await expect(this.locators.codeEditor).toHaveValue(code);
  }

  async expectRunTestsAvailable(): Promise<void> {
    await expect(this.locators.runTestsButton).toBeVisible();
  }

  async expectTestFailed(testNumber: number): Promise<void> {
    await expect(this.locators.result).toContainText(`✗ Тест ${testNumber}`);
    await expect(this.locators.result).not.toContainText(`✓ Тест ${testNumber}`);
  }

  async expectAllTestsPassed(count: number): Promise<void> {
    const lines = Array.from({ length: count }, (_, index) => `✓ Тест ${index + 1}`);

    await expect(this.locators.result).toHaveText(new RegExp(`^\\s*${lines.join('\\s+')}\\s*$`));
  }

  async expectDone(): Promise<void> {
    await expect(this.locators.doneMarker).toBeVisible();
  }
}
