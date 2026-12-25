import type { Locator, Page } from '@playwright/test';
import { CourseProgressCard } from '@app/ui/components';

// The site has no data-test attributes, so ids/classes/names are used.
export class DashboardPageLocators {
  readonly welcomeMessage: Locator;
  readonly courseCards: Locator;

  constructor(page: Page) {
    this.welcomeMessage = page.locator('#main > p.muted');
    // List of cards; one card = one CourseProgressCard instance (built in the page method).
    this.courseCards = page.locator(`#main ${CourseProgressCard.selector}`);
  }
}
