import { test, expect } from '@fixtures';
import { authTexts, createUniqueUser, studentUser, unknownUserEmail, wrongPassword } from '@data';

test.use({
  userToLogin: null,
  // Negative scenarios: the browser logs the API answers for a wrong password (401)
  // and for an already registered email (409)
  allowedConsoleErrors: /status of (401|409)/,
});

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

  test('[E2E-0002] login with wrong password and empty email', { tag: ['@e2e', '@auth'] }, async ({ signInPage }) => {
    await test.step('Wrong password is rejected: the sign-in API answers 401 and an error is shown', async () => {
      await signInPage.openFromHome();
      const apiCall = await signInPage.signInAndCaptureApiCall({
        email: unknownUserEmail(),
        password: wrongPassword(),
      });

      expect(apiCall.status).toBe(401);
      await signInPage.expectUrl(/\/sign-in/);
      await signInPage.header.expectSignedOut();
      await signInPage.expectError(authTexts.invalidCredentialsError);
    });

    await test.step('Empty email is blocked by HTML5 validation', async () => {
      await signInPage.openFromHome();
      await signInPage.signIn({ email: '', password: 'any-password' });
      await signInPage.expectEmailInvalid('valueMissing');
      await signInPage.expectUrl(/\/sign-in/);
    });
  });

  test('[E2E-0003] logout', { tag: ['@e2e', '@auth'] }, async ({ signInPage, dashboardPage }) => {
    await test.step('Log in as a student', async () => {
      await signInPage.openFromHome();
      await signInPage.signIn(studentUser);
      await dashboardPage.header.expectSignedIn();
    });

    await test.step('Log out and see the sign-in link again', async () => {
      await dashboardPage.header.signOut();
      await signInPage.header.expectSignedOut();
    });
  });

  test('[E2E-0004] sign up: new user can log in, duplicate email is rejected', { tag: ['@e2e', '@auth'] }, async ({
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

    await test.step('Signing up again with the same email is rejected', async () => {
      await dashboardPage.header.signOut();
      await signUpPage.openFromHeader();
      await signUpPage.signUp(user);
      await signUpPage.expectError(authTexts.duplicateEmailError);
      await signUpPage.expectUrl(/\/sign-up/);
    });
  });
});
