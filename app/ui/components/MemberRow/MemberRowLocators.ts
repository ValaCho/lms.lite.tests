import type { Locator } from '@playwright/test';

// The site has no data-test attributes, so ids/classes/names are used.
export class MemberRowLocators {
  readonly revokeButton: Locator;

  constructor(root: Locator) {
    this.revokeButton = root.getByRole('button', { name: 'Відкликати доступ' });
  }
}
