import { expect, type Locator } from '@playwright/test';
import { acceptNextDialog } from '../../../utils/dialog';
import { BaseComponent } from '../BaseComponent';
import { CollapsibleSectionLocators } from './CollapsibleSectionLocators';

// <details> block of the admin pages: new chapter, new exercise, an existing exercise
export class CollapsibleSection extends BaseComponent {
  static readonly selector = 'details.section';

  private readonly locators: CollapsibleSectionLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new CollapsibleSectionLocators(root);
  }

  // Root for the form component that lives inside the section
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
