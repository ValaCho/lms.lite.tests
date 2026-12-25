import type { Locator, Page } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class SignUpPageLocators {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    const main = page.locator('#main');

    this.nameInput = main.locator('input[name="name"]');
    this.emailInput = main.locator('input[name="email"]');
    this.passwordInput = main.locator('input[name="password"]');
    this.submitButton = main.locator('button[type="submit"]');
    this.errorMessage = main.getByRole('alert');
  }
}
