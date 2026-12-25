import { expect, type Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

// Any form of the site that is sent through the API: one submit button and a status message after saving
export abstract class BaseForm extends BaseComponent {
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;

  constructor(root: Locator) {
    super(root);
    this.submitButton = root.locator('button[type="submit"]');
    this.successMessage = root.getByRole('status');
  }

  // Only clicks: for invalid data and for forms that open another page
  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  // Waits until the server has saved the data. Leaving the page earlier races with the request.
  async save(): Promise<void> {
    await this.submit();
    await expect(this.successMessage).toHaveText('Збережено');
  }
}
