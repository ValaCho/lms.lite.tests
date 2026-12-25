import { test, expect } from '@fixtures';
import { authTexts, createUniqueUser, studentUser, unknownUserEmail, wrongPassword } from '@data';

test.use({ userToLogin: null });

test.describe('Authorization', () => {
  test('[E2E-0001] successful login as a student', { tag: ['@e2e', '@auth'] }, async ({ signInPage, dashboardPage }) => {
    await test.step('Log in with valid student credentials: the sign-in API answers 200', async () => {
      await signInPage.openFromHome();
      const apiCall = await signInPage.signInAndCaptureApiCall(studentUser);

      expect(apiCall.status).toBe(200);
      expect(apiCall.request).toMatchObject({ email: studentUser.email });
    });

    await test.step('Dashboard opens and the student role is shown in the header', async () => {
      await dashboardPage.expectUrl(/\/dashboard/);
      await dashboardPage.header.expectUserName(authTexts.studentRole);
      await dashboardPage.header.expectSignedIn();
    });
  });

  test('[E2E-0004] sign up: new user can log out and log back in', { tag: ['@e2e', '@auth'] }, async ({
    signInPage,
    signUpPage,
    dashboardPage,
  }) => {
    const user = createUniqueUser();

    await test.step('Sign up with a new email', async () => {
      await signUpPage.openFromHome();
      await signUpPage.signUp(user);
      await dashboardPage.expectUrl(/\/dashboard/);
      await dashboardPage.expectWelcome(authTexts.welcome(user.name));
    });

    await test.step('The new account works: log out and log back in', async () => {
      await dashboardPage.header.signOut();
      await signInPage.openFromHeader();
      await signInPage.signIn(user);
      await dashboardPage.expectUrl(/\/dashboard/);
    });
  });

  test('[E2E-0027] login with an empty email is blocked by the browser', { tag: ['@e2e', '@auth'] }, async ({
    signInPage,
  }) => {
    await test.step('Submit the form with an empty email', async () => {
      await signInPage.openFromHome();
      await signInPage.signIn({ email: '', password: 'any-password' });
    });

    await test.step('The email field is highlighted and the user stays on the sign-in page', async () => {
      await signInPage.expectEmailInvalid('valueMissing');
      await signInPage.expectUrl(/\/sign-in/);
    });
  });
});

test.describe('Authorization: rejected by the server', () => {
  // The browser logs the API answers for a wrong password (401) and an already registered email (409)
  test.use({ allowedConsoleErrors: /status of (401|409)/ });

  test('[E2E-0002] login with a wrong password is rejected', { tag: ['@e2e', '@auth'] }, async ({ signInPage }) => {
    await test.step('Log in with a wrong password: the sign-in API answers 401', async () => {
      await signInPage.openFromHome();
      const apiCall = await signInPage.signInAndCaptureApiCall({
        email: unknownUserEmail(),
        password: wrongPassword(),
      });

      expect(apiCall.status).toBe(401);
    });

    await test.step('An error is shown and the user stays signed out', async () => {
      await signInPage.expectUrl(/\/sign-in/);
      await signInPage.header.expectSignedOut();
      await signInPage.expectError(authTexts.invalidCredentialsError);
    });
  });

  test('[E2E-0028] sign up with an already registered email is rejected', { tag: ['@e2e', '@auth'] }, async ({
    signUpPage,
    dashboardPage,
  }) => {
    const user = createUniqueUser();

    await test.step('Sign up with a new email and log out', async () => {
      await signUpPage.openFromHome();
      await signUpPage.signUp(user);
      await dashboardPage.expectUrl(/\/dashboard/);
      await dashboardPage.header.signOut();
    });

    await test.step('Signing up again with the same email is rejected', async () => {
      await signUpPage.openFromHeader();
      await signUpPage.signUp(user);
      await signUpPage.expectError(authTexts.duplicateEmailError);
      await signUpPage.expectUrl(/\/sign-up/);
    });
  });
});
