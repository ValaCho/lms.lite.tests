import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class ChapterFormLocators {
  readonly titleInput: Locator;
  readonly publishedCheckbox: Locator;
  readonly videoInput: Locator;
  readonly notesInput: Locator;
  readonly homeworkInput: Locator;

  constructor(root: Locator) {
    this.titleInput = root.locator('input[name="title"]');
    this.publishedCheckbox = root.locator('input[name="published"]');
    this.videoInput = root.locator('input[name="video_url"]');
    this.notesInput = root.locator('textarea[name="notes"]');
    this.homeworkInput = root.locator('textarea[name="homework"]');
  }
}
