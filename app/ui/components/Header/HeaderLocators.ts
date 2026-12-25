import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so roles and visible texts are used.
export class HeaderLocators {
  readonly signInLink: Locator;
  readonly signUpLink: Locator;
  readonly signOutButton: Locator;
  readonly userName: Locator;

  constructor(root: Locator) {
    this.signInLink = root.getByRole('link', { name: 'Увійти' });
    this.signUpLink = root.getByRole('link', { name: 'Зареєструватися' });
    this.signOutButton = root.getByRole('button', { name: 'Вийти' });
    this.userName = root.locator('.username');
  }
}
