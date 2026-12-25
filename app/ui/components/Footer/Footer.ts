import type { Page } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

// No locators of its own yet: add FooterLocators when a test needs an element of the footer
export class Footer extends BaseComponent {
  constructor(page: Page) {
    super(page.locator('footer'));
  }
}
