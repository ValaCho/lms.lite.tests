import type { Locator, Page } from '@playwright/test';

export class SignInPageLocators {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    const main = page.locator('#main');

    this.emailInput = main.locator('input[name="email"]');
    this.passwordInput = main.locator('input[name="password"]');
    this.submitButton = main.locator('button[type="submit"]');
    this.errorMessage = main.getByRole('alert');
  }
}
