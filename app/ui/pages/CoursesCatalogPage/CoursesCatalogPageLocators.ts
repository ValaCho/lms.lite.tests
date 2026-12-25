import type { Locator, Page } from '@playwright/test';
import { CourseCard } from '../../components';

// The site has no data-test attributes, so ids/classes/names are used.
export class CoursesCatalogPageLocators {
  readonly searchInput: Locator;
  readonly categorySelect: Locator;
  readonly categoryOptions: Locator;
  readonly findButton: Locator;
  readonly resetLink: Locator;
  readonly emptyMessage: Locator;
  readonly courseCards: Locator;

  constructor(page: Page) {
    const filters = page.locator('form.filters');

    this.searchInput = filters.locator('input[name="q"]');
    this.categorySelect = filters.locator('select[name="category"]');
    this.categoryOptions = this.categorySelect.locator('option');
    this.findButton = filters.getByRole('button', { name: 'Знайти' });
    this.resetLink = filters.getByRole('link', { name: 'Скинути' });
    this.emptyMessage = page.locator('#main p.empty');
    // List of cards; one card = one CourseCard instance (built in the page method).
    this.courseCards = page.locator(`#main ${CourseCard.selector}`);
  }
}
