import type { Locator, Page } from '@playwright/test';
import { CourseCard } from '@app/ui/components';

export class CoursesCatalogPageLocators {
  readonly searchInput: Locator;
  readonly categorySelect: Locator;
  readonly categoryOptions: Locator;
  readonly findButton: Locator;
  readonly emptyMessage: Locator;
  readonly courseCards: Locator;

  constructor(page: Page) {
    const filters = page.locator('form.filters');

    this.searchInput = filters.locator('input[name="q"]');
    this.categorySelect = filters.locator('select[name="category"]');
    this.categoryOptions = this.categorySelect.locator('option');
    this.findButton = filters.getByRole('button', { name: 'Знайти' });
    this.emptyMessage = page.locator('#main p.empty');
    this.courseCards = page.locator(`#main ${CourseCard.selector}`);
  }
}
