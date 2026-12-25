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
});
