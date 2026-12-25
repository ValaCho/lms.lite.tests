import { test } from '@fixtures';
import { DEMO_COURSE, searchData } from '@data';

test.describe('Course catalog', () => {
  test.beforeEach(async ({ catalogPage }) => {
    await catalogPage.open();
  });

  test('[E2E-0016] search and category filter', { tag: ['@e2e', '@catalog'] }, async ({ catalogPage }) => {
    await test.step('Search by an existing query finds the course', async () => {
      await catalogPage.search(searchData.existingQuery);
      await catalogPage.expectUrl(/q=/);
      await catalogPage.courseByTitle(DEMO_COURSE.title).expectVisible();
    });

    await test.step('Search by a missing query finds nothing', async () => {
      await catalogPage.search(searchData.missingQuery());
      await catalogPage.expectNothingFound();
    });

    await test.step('Category filter shows the course', async () => {
      await catalogPage.open();
      await catalogPage.filterByCategory(DEMO_COURSE.category);
      await catalogPage.expectUrl(/category=/);
      await catalogPage.courseByTitle(DEMO_COURSE.title).expectVisible();
    });
  });

  test('[E2E-0017] reset clears search and category filter', { tag: ['@e2e', '@catalog'] }, async ({ catalogPage }) => {
    // KNOWN BUG: after "Reset" the URL and search are cleared, but the category select keeps the old value
    // for several seconds (it is cleared only after a reload). With test.fail the result depended on timing
    // (it sometimes passed under load), so the test is skipped until the bug is fixed.
    test.fixme(true, 'Known bug: "Скинути" does not clear the category select right away');

    await test.step('Precondition: both search and category are applied', async () => {
      await catalogPage.fillSearch(searchData.existingQuery);
      await catalogPage.filterByCategory(DEMO_COURSE.category);
      await catalogPage.expectUrl(/q=[^&]+&category=[^&]+/);
    });

    await test.step('Reset clears the URL, the search and the category', async () => {
      await catalogPage.resetFilters();
      await catalogPage.expectUrl(/\/courses$/);
      await catalogPage.expectFiltersCleared();
    });
  });
});
