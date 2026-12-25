import { test } from '@fixtures';
import { SESSION_COOKIE, studentUser } from '@data';

// Logout revokes the session on the server, so the test signs in through the API and gets its own one
test.use({ userToLogin: null });

test.describe('Session', () => {
  test.beforeEach(async ({ apiSession }) => {
    await apiSession.loginAs(studentUser);
  });

  test('[E2E-0006] session cookie is httpOnly and is removed on logout', { tag: ['@e2e', '@auth'] }, async ({
    dashboardPage,
  }) => {
    await test.step('The session cookie exists and is not readable from JavaScript', async () => {
      await dashboardPage.open();
      await dashboardPage.expectCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'Lax' });
    });

    await test.step('Logout removes the session cookie', async () => {
      await dashboardPage.header.signOut();
      await dashboardPage.header.expectSignedOut();
      await dashboardPage.expectNoCookie(SESSION_COOKIE);
    });
  });
});
