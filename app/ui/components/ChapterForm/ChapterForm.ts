import type { Locator } from '@playwright/test';
import { BaseForm } from '../BaseForm';
import type { ChapterFormData } from './ChapterForm.types';
import { ChapterFormLocators } from './ChapterFormLocators';

// Creates a chapter on the admin course page
export class ChapterForm extends BaseForm {
  private readonly locators: ChapterFormLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new ChapterFormLocators(root);
  }

  async fill({ title, published }: ChapterFormData): Promise<void> {
    if (title !== undefined) await this.locators.titleInput.fill(title);
    if (published !== undefined) await this.locators.publishedCheckbox.setChecked(published);
  }
}
