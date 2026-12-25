import { expect, type Page } from '@playwright/test';
import { CourseCard } from '../../components';
import { BasePage } from '../BasePage';
import { CoursesCatalogPageLocators } from './CoursesCatalogPageLocators';

export class CoursesCatalogPage extends BasePage {
  url = '/courses';

  private readonly locators: CoursesCatalogPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new CoursesCatalogPageLocators(page);
  }

  courseByTitle(title: string): CourseCard {
    return new CourseCard(
      this.locators.courseCards.filter({ has: this.page.getByRole('heading', { name: title }) }),
    );
  }

  async fillSearch(query: string): Promise<void> {
    await this.locators.searchInput.fill(query);
  }

  async search(query: string): Promise<void> {
    await this.fillSearch(query);
    await this.applyFilters('q', query);
  }

  async filterByCategory(category: string): Promise<void> {
    await this.locators.categorySelect.selectOption({ label: category });
    await this.applyFilters('category', category);
  }

  async resetFilters(): Promise<void> {
    await this.locators.resetLink.click();
  }

  async expectNothingFound(): Promise<void> {
    await expect(this.locators.emptyMessage).toBeVisible();
    await expect(this.locators.courseCards).toHaveCount(0);
  }

  async expectCategoryAvailable(category: string): Promise<void> {
    await expect(this.locators.categoryOptions.filter({ hasText: category })).toHaveCount(1);
  }

  async expectFiltersCleared(): Promise<void> {
    await expect(this.locators.searchInput).toHaveValue('');
    await expect(this.locators.categorySelect).toHaveValue('');
  }

  // The form reloads the whole page. waitForURL also waits for the load event: leaving a page that is
  // still loading makes Next.js report "Connection closed" in the console.
  private async applyFilters(parameter: 'q' | 'category', value: string): Promise<void> {
    await this.locators.findButton.click();
    await this.page.waitForURL((url) => url.searchParams.get(parameter) === value);
  }
}
