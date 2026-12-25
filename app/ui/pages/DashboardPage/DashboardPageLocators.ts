import type { Locator, Page } from '@playwright/test';
import { CourseProgressCard } from '@app/ui/components';

export class DashboardPageLocators {
  readonly welcomeMessage: Locator;
  readonly courseCards: Locator;

  constructor(page: Page) {
    this.welcomeMessage = page.locator('#main > p.muted');
    this.courseCards = page.locator(`#main ${CourseProgressCard.selector}`);
  }
}
