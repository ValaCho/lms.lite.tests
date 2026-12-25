import { expect, type Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { DashboardPageLocators } from './DashboardPageLocators';

export class DashboardPage extends BasePage {
  url = '/dashboard';

  private readonly locators: DashboardPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new DashboardPageLocators(page);
  }

  async expectWelcome(text: string): Promise<void> {
    await expect(this.locators.welcomeMessage).toContainText(text);
  }
}
