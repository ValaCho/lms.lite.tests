import type { Locator, Page } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class DashboardPageLocators {
  readonly welcomeMessage: Locator;

  constructor(page: Page) {
    this.welcomeMessage = page.locator('#main > p.muted');
  }
}
