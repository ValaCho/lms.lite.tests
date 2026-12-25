import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class CollapsibleSectionLocators {
  readonly summary: Locator;
  // The first form is the content; an existing exercise also has a separate delete form
  readonly contentForm: Locator;

  constructor(root: Locator) {
    this.summary = root.locator('summary');
    this.contentForm = root.locator('form').first();
  }
}
