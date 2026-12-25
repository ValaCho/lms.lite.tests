import { expect, type Locator } from '@playwright/test';
import { expectFieldInvalid, type ValidityKind } from '../../../utils/validation';
import { BaseForm } from '../BaseForm';
import type { CourseFormData } from './CourseForm.types';
import { CourseFormLocators } from './CourseFormLocators';

// The same form creates a course (courses list) and edits it (course page)
export class CourseForm extends BaseForm {
  private readonly locators: CourseFormLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new CourseFormLocators(root);
  }

  async fill({ title, description, category, published }: CourseFormData): Promise<void> {
    if (title !== undefined) await this.locators.titleInput.fill(title);
    if (description !== undefined) await this.locators.descriptionInput.fill(description);
    if (category !== undefined) await this.locators.categoryInput.fill(category);
    if (published !== undefined) await this.locators.publishedCheckbox.setChecked(published);
  }

  async expectNotPublished(): Promise<void> {
    await expect(this.locators.publishedCheckbox).not.toBeChecked();
  }

  async expectTitleInvalid(kind: ValidityKind): Promise<void> {
    await expectFieldInvalid(this.locators.titleInput, kind);
  }
}
