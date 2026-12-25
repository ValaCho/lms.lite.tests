import { expect, type Locator, type Page } from '@playwright/test';
import { expectFieldInvalid, type ValidityKind } from '@app/utils/validation';
import { StaticPage } from '../StaticPage';
import type { SignUpData, SignUpField } from './SignUpPage.types';
import { SignUpPageLocators } from './SignUpPageLocators';

export class SignUpPage extends StaticPage {
  readonly url = '/sign-up';

  private readonly locators: SignUpPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new SignUpPageLocators(page);
  }

  // The way a guest gets here: the site root, then the link in the header
  async openFromHome(): Promise<void> {
    await this.openPath('/');
    await this.openFromHeader();
  }

  async openFromHeader(): Promise<void> {
    await this.header.openSignUp();
    await this.expectUrl(/\/sign-up/);
  }

  async signUp({ name, email, password }: SignUpData): Promise<void> {
    await this.locators.nameInput.fill(name);
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
  }

  async expectError(text: string): Promise<void> {
    await expect(this.locators.errorMessage).toHaveText(text);
  }

  async expectFieldInvalid(field: SignUpField, kind: ValidityKind): Promise<void> {
    const fields: Record<SignUpField, Locator> = {
      name: this.locators.nameInput,
      email: this.locators.emailInput,
      password: this.locators.passwordInput,
    };

    await expectFieldInvalid(fields[field], kind);
  }
}
