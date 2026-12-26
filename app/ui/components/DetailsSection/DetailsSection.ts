import { expect, type Locator } from '@playwright/test';
import { acceptNextDialog } from '@app/utils/dialog';
import { BaseComponent } from '../BaseComponent';
import { DetailsSectionLocators } from './DetailsSectionLocators';

export class DetailsSection extends BaseComponent {
  static readonly selector = 'details.section';
  private readonly locators: DetailsSectionLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new DetailsSectionLocators(root);
  }

  get formRoot(): Locator {
    return this.locators.contentForm;
  }

  async expand(): Promise<void> {
    await this.locators.summary.click();
    await expect(this.root).toHaveAttribute('open');
  }

  async expectSummary(text: string): Promise<void> {
    await expect(this.locators.summary).toContainText(text);
  }

  async clickAndConfirm(buttonName: string): Promise<void> {
    acceptNextDialog(this.root.page());
    await this.root.getByRole('button', { name: buttonName }).click();
  }
}
