import { expect, type Locator } from '@playwright/test';

export type ValidityKind = 'valueMissing' | 'typeMismatch' | 'tooShort';

// Native HTML5 field validation
export async function expectFieldInvalid(field: Locator, kind: ValidityKind): Promise<void> {
  await expect
    .poll(() => field.evaluate((el, k) => (el as HTMLInputElement).validity[k], kind), {
      message: `field validity.${kind}`,
    })
    .toBe(true);
}
