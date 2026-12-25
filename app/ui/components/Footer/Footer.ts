import { expect, type Page } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';
import { FooterLocators } from './FooterLocators';

export class Footer extends BaseComponent {
  private readonly locators: FooterLocators;

  constructor(page: Page) {
    super(page.locator('footer'));
    this.locators = new FooterLocators(this.root);
  }

  async expectTagline(text: string): Promise<void> {
    await expect(this.locators.tagline).toHaveText(text);
  }
}
