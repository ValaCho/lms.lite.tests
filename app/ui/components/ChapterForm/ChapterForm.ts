import type { Locator } from '@playwright/test';
import { expectFieldInvalid, type ValidityKind } from '../../../utils/validation';
import { BaseForm } from '../BaseForm';
import type { ChapterFormData } from './ChapterForm.types';
import { ChapterFormLocators } from './ChapterFormLocators';

// The same form creates a chapter (course page) and edits it (chapter page)
export class ChapterForm extends BaseForm {
  private readonly locators: ChapterFormLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new ChapterFormLocators(root);
  }

  async fill({ title, published, video, notes, homework }: ChapterFormData): Promise<void> {
    if (title !== undefined) await this.locators.titleInput.fill(title);
    if (published !== undefined) await this.locators.publishedCheckbox.setChecked(published);
    if (video !== undefined) await this.locators.videoInput.fill(video);
    if (notes !== undefined) await this.locators.notesInput.fill(notes);
    if (homework !== undefined) await this.locators.homeworkInput.fill(homework);
  }

  async expectVideoInvalid(kind: ValidityKind): Promise<void> {
    await expectFieldInvalid(this.locators.videoInput, kind);
  }
}
