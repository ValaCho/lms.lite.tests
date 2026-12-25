import { expect, type Page } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { HeaderLocators } from './HeaderLocators';

export class Header extends BaseComponent {
  private readonly locators: HeaderLocators;

  constructor(page: Page) {
    super(page.locator('header'));
    this.locators = new HeaderLocators(this.root);
  }

  async openSignIn(): Promise<void> {
    await this.locators.signInLink.click();
  }

  async openSignUp(): Promise<void> {
    await this.locators.signUpLink.click();
  }

  async signOut(): Promise<void> {
    await this.locators.signOutButton.click();
  }

  async expectSignedIn(): Promise<void> {
    await expect(this.locators.signOutButton).toBeVisible();
  }

  async expectSignedOut(): Promise<void> {
    await expect(this.locators.signInLink).toBeVisible();
    await expect(this.locators.signOutButton).toHaveCount(0);
  }

  async expectUserName(name: string): Promise<void> {
    await expect(this.locators.userName).toContainText(name);
  }
}
