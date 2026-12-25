# Example — Locators classes

Two kinds, same shape: only `readonly` `Locator` fields assigned in the constructor.
The code below is copied from the repo. If a file has changed since, the file wins.

## Page locators — scoped to `page`

Only elements that belong to this page and do not repeat. Shared blocks (header, cards, forms) live in
their components.

```typescript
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
```

```typescript
import type { Locator, Page } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class SignInPageLocators {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    const main = page.locator('#main');

    this.emailInput = main.locator('input[name="email"]');
    this.passwordInput = main.locator('input[name="password"]');
    this.submitButton = main.locator('button[type="submit"]');
    this.errorMessage = main.getByRole('alert');
  }
}
```

## Component / modal locators — scoped to `root`

Never use `page` here: everything is relative to the component's root so the class works for any instance.

```typescript
import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class ExerciseCardLocators {
  readonly quizOptions: Locator;
  readonly codeEditor: Locator;
  readonly checkAnswerButton: Locator;
  readonly runTestsButton: Locator;
  readonly result: Locator;
  readonly doneMarker: Locator;

  constructor(root: Locator) {
    this.quizOptions = root.getByRole('radio');
    this.codeEditor = root.locator('textarea.code');
    this.checkAnswerButton = root.getByRole('button', { name: 'Перевірити відповідь' });
    this.runTestsButton = root.getByRole('button', { name: 'Запустити тести' });
    // Quiz feedback or the list of code checks
    this.result = root.locator('pre.code-results');
    this.doneMarker = root.getByText('✓ Виконано');
  }
}
```
