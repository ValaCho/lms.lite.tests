import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class ExerciseFormLocators {
  readonly titleInput: Locator;
  readonly kindSelect: Locator;
  readonly promptInput: Locator;
  readonly optionsInput: Locator;
  readonly answerInput: Locator;
  readonly starterInput: Locator;
  readonly testsInput: Locator;

  constructor(root: Locator) {
    this.titleInput = root.locator('input[name="title"]');
    this.kindSelect = root.locator('select[name="kind"]');
    this.promptInput = root.locator('textarea[name="prompt"]');
    this.optionsInput = root.locator('textarea[name="options"]');
    this.answerInput = root.locator('input[name="answer"]');
    this.starterInput = root.locator('textarea[name="starter"]');
    this.testsInput = root.locator('textarea[name="tests"]');
  }
}
