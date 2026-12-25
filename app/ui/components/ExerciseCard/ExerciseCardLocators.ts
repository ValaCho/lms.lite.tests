import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class ExerciseCardLocators {
  readonly quizOptions: Locator;
  readonly codeEditor: Locator;
  readonly checkAnswerButton: Locator;
  readonly runTestsButton: Locator;
  readonly result: Locator;
  readonly doneMarker: Locator;

  constructor(root: Locator) {
    this.quizOptions = root.getByRole('radio');
    this.codeEditor = root.locator('textarea.code');
    this.checkAnswerButton = root.getByRole('button', { name: 'Перевірити відповідь' });
    this.runTestsButton = root.getByRole('button', { name: 'Запустити тести' });
    // Quiz feedback or the list of code checks
    this.result = root.locator('pre.code-results');
    this.doneMarker = root.getByText('✓ Виконано');
  }
}
