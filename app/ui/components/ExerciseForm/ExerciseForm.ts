import type { Locator } from '@playwright/test';
import { BaseForm } from '../BaseForm';
import type { CodeData, QuizData } from './ExerciseForm.types';
import { ExerciseFormLocators } from './ExerciseFormLocators';

export class ExerciseForm extends BaseForm {
  private readonly locators: ExerciseFormLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new ExerciseFormLocators(root);
  }

  async fillQuiz({ title, prompt, options, answer }: QuizData): Promise<void> {
    await this.locators.titleInput.fill(title);
    await this.locators.kindSelect.selectOption('QUIZ');
    await this.locators.promptInput.fill(prompt);
    await this.locators.optionsInput.fill(options);
    await this.locators.answerInput.fill(answer);
  }

  async fillCode({ title, prompt, starter, tests }: CodeData): Promise<void> {
    await this.locators.titleInput.fill(title);
    await this.locators.kindSelect.selectOption('CODE');
    await this.locators.promptInput.fill(prompt);
    await this.locators.starterInput.fill(starter);
    await this.locators.testsInput.fill(tests);
  }
}
