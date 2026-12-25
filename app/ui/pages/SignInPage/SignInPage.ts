import { expect, type Page } from '@playwright/test';
import type { Credentials } from '@app/api/authApi';
import { captureApiCall, type ApiCall } from '@app/utils/apiCall';
import { expectFieldInvalid, type ValidityKind } from '@app/utils/validation';
import { StaticPage } from '../StaticPage';
import { SignInPageLocators } from './SignInPageLocators';

export class SignInPage extends StaticPage {
  readonly url = '/sign-in';

  private readonly locators: SignInPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new SignInPageLocators(page);
  }

  // The way a guest gets here: the site root, then the link in the header
  async openFromHome(): Promise<void> {
    await this.openPath('/');
    await this.openFromHeader();
  }

  async openFromHeader(): Promise<void> {
    await this.header.openSignIn();
    await this.expectUrl(/\/sign-in/);
  }

  async signIn({ email, password }: Credentials): Promise<void> {
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
  }

  async signInAndCaptureApiCall(credentials: Credentials): Promise<ApiCall> {
    return captureApiCall(this.page, '/api/auth/sign-in', () => this.signIn(credentials));
  }

  async expectError(text: string): Promise<void> {
    await expect(this.locators.errorMessage).toHaveText(text);
  }

  async expectEmailInvalid(kind: ValidityKind): Promise<void> {
    await expectFieldInvalid(this.locators.emailInput, kind);
  }
}
