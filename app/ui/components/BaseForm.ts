import { expect, type Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export abstract class BaseForm extends BaseComponent {
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;

  constructor(root: Locator) {
    super(root);
    this.submitButton = root.locator('button[type="submit"]');
    this.successMessage = root.getByRole('status');
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async save(): Promise<void> {
    await this.submit();
    await expect(this.successMessage).toHaveText('Збережено');
  }
}
