# Example — pages composed of components

The code below is copied from the repo. If a file has changed since, the file wins.

## `app/ui/pages/BasePage.ts`

Header and footer are on every page, so `BasePage` creates them once.

```typescript
import { expect, type Cookie, type Page } from '@playwright/test';
import { Footer, Header } from '../components';

export abstract class BasePage {
  abstract url: string;

  readonly header: Header;
  readonly footer: Footer;

  constructor(protected readonly page: Page) {
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }

  // For routes that redirect somewhere else, e.g. a protected page opened by a guest
  async openPath(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async clearCookies(): Promise<void> {
    await this.page.context().clearCookies();
  }

  async expectUrl(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async expectCookie(name: string, attributes: Partial<Cookie>): Promise<void> {
    await expect.poll(() => this.cookie(name), { message: `cookie ${name}` }).toMatchObject(attributes);
  }

  async expectNoCookie(name: string): Promise<void> {
    await expect.poll(() => this.cookie(name), { message: `cookie ${name}` }).toBeUndefined();
  }

  private async cookie(name: string): Promise<Cookie | undefined> {
    const cookies = await this.page.context().cookies();

    return cookies.find((cookie) => cookie.name === name);
  }
}
```

## `app/ui/pages/AdminCoursesPage/AdminCoursesPage.ts`

Courses list of the admin: composes the course form (one instance → field). Page-only elements stay in
`AdminCoursesPageLocators`.

```typescript
import { expect, type Page } from '@playwright/test';
import { CourseForm, type CourseFormData } from '../../components';
import { BasePage } from '../BasePage';
import { AdminCoursesPageLocators } from './AdminCoursesPageLocators';

export class AdminCoursesPage extends BasePage {
  url = '/admin/courses';

  readonly newCourseForm: CourseForm;

  private readonly locators: AdminCoursesPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new AdminCoursesPageLocators(page);
    this.newCourseForm = new CourseForm(this.locators.newCourseForm);
  }

  async countCourses(): Promise<number> {
    return this.locators.courseLinks.count();
  }

  // Opens the list, creates a course and returns its slug
  async createCourse(data: CourseFormData): Promise<string> {
    await this.open();
    await this.newCourseForm.fill(data);
    await this.newCourseForm.submit();
    return this.waitForCreatedCourse();
  }

  // After creation the site opens the page of the new course
  async waitForCreatedCourse(): Promise<string> {
    await this.page.waitForURL(/\/admin\/courses\/[^/]+$/);
    return new URL(this.page.url()).pathname.split('/').pop()!;
  }

  async expectCoursesCount(count: number): Promise<void> {
    await expect(this.locators.courseLinks).toHaveCount(count);
  }

  async expectCourseListed(title: string): Promise<void> {
    await expect(this.locators.courseLinks.filter({ hasText: title })).toBeVisible();
  }

  async expectCourseNotListed(title: string): Promise<void> {
    await expect(this.locators.courseLinks.filter({ hasText: title })).toHaveCount(0);
  }
}
```

## `app/ui/pages/CoursesCatalogPage/CoursesCatalogPage.ts`

Listing page: repeatable components are returned by methods, built from a list locator.

```typescript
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
```

## Usage in a test

```typescript
// tests/e2e/catalog/search-by-title.spec.ts
import { test } from '@fixtures';
import { DEMO_COURSE, searchData } from '@data';

test.describe('Course catalog', () => {
  test('[E2E-NNNN] search finds the demo course', { tag: ['@e2e', '@catalog'] }, async ({ catalogPage }) => {
    await test.step('Search by an existing query', async () => {
      await catalogPage.open();
      await catalogPage.search(searchData.existingQuery);
      await catalogPage.courseByTitle(DEMO_COURSE.title).expectVisible();
    });
  });
});
```

- Header/footer are reached through any page: `await catalogPage.header.expectSignedIn()`.
- A composed block is reached by field: `await adminCoursesPage.newCourseForm.submit()`.

## Barrels

`app/ui/pages/CoursesCatalogPage/index.ts`

```typescript
export { CoursesCatalogPage } from './CoursesCatalogPage';
```

`app/ui/pages/index.ts` re-exports every page:

```typescript
export { BasePage } from './BasePage';
export { CoursesCatalogPage } from './CoursesCatalogPage';
```

Register every new page in `tests/fixtures/pages.ts`. Components and modals are not fixtures.
