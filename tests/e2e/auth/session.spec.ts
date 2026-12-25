import { test } from '@fixtures';
import { protectedPages, SESSION_COOKIE, studentUser } from '@data';

test.describe('Session', () => {
  test.describe('logged in student (saved API session)', () => {
    test('[E2E-0005] session survives a page reload', { tag: ['@e2e', '@auth'] }, async ({ dashboardPage }) => {
      await test.step('Open the dashboard with the saved session', async () => {
        await dashboardPage.open();
        await dashboardPage.header.expectSignedIn();
      });

      await test.step('After a reload the user is still logged in', async () => {
        await dashboardPage.reload();
        await dashboardPage.expectUrl(/\/dashboard/);
        await dashboardPage.header.expectSignedIn();
      });
    });
  });

  test.describe('student with an own API session (logout revokes it on the server)', () => {
    test.use({ userToLogin: null });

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

    test('[E2E-0007] deleting the session cookie logs the user out', { tag: ['@e2e', '@auth'] }, async ({
      dashboardPage,
    }) => {
      await test.step('Open the dashboard as a logged in student', async () => {
        await dashboardPage.open();
        await dashboardPage.header.expectSignedIn();
      });

      await test.step('Without the cookie the dashboard redirects to sign-in', async () => {
        await dashboardPage.clearCookies();
        await dashboardPage.reload();
        await dashboardPage.expectUrl(/\/sign-in/);
      });
    });
  });

  test.describe('guest (no session)', () => {
    test.use({ userToLogin: null });

    protectedPages.forEach(({ id, title, path }) => {
      test(`[${id}] guest is redirected to sign-in from ${title}`, { tag: ['@e2e', '@auth'] }, async ({ signInPage }) => {
        await test.step(`Open ${path} without a session`, async () => {
          await signInPage.openPath(path);
        });

        await test.step('The guest ends up on the sign-in page', async () => {
          await signInPage.expectUrl(/\/sign-in/);
          await signInPage.header.expectSignedOut();
        });
      });
    });
  });
});
