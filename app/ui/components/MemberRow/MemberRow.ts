import type { Locator } from '@playwright/test';
import { acceptNextDialog } from '../../../utils/dialog';
import { BaseComponent } from '../BaseComponent';
import { MemberRowLocators } from './MemberRowLocators';

// One student in the members list of a course
export class MemberRow extends BaseComponent {
  private readonly locators: MemberRowLocators;

  constructor(root: Locator) {
    super(root);
    this.locators = new MemberRowLocators(root);
  }

  async revokeAccess(): Promise<void> {
    acceptNextDialog(this.root.page());
    await this.locators.revokeButton.click();
  }
}
