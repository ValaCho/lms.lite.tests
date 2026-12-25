import { test } from '@fixtures';
import { createUniqueUser, invalidSignUpCases } from '@data';

test.use({ userToLogin: null });

test.describe('Sign up validation', () => {
  invalidSignUpCases.forEach(({ id, title, overrides, field, violation }) => {
    test(`[${id}] sign up is blocked: ${title}`, { tag: ['@e2e', '@auth'] }, async ({ signUpPage }) => {
      await test.step('Open the sign-up form', async () => {
        await signUpPage.openFromHome();
      });

      await test.step('Submit the form with invalid data', async () => {
        await signUpPage.signUp(createUniqueUser(overrides));
      });

      await test.step('The browser blocks the submit and highlights the field', async () => {
        await signUpPage.expectFieldInvalid(field, violation);
        await signUpPage.expectUrl(/\/sign-up/);
        await signUpPage.header.expectSignedOut();
      });
    });
  });
});
