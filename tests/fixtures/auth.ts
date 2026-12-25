import { test as base } from '@playwright/test';
import { signInViaApi } from '../../app/api/authApi';
import { sessionFile } from '../../app/utils/session';
import { studentUser, type SeededUser } from '../data';

export type AuthFixtures = {
  // Whose saved session the browser starts with. Overridden in a spec via
  // test.use({ userToLogin: adminUser }), null means a guest without a session.
  userToLogin: SeededUser | null;
  // Own server-side session for tests that sign out (the saved sessions are shared between tests)
  apiSession: { loginAs: (user: SeededUser) => Promise<void> };
};

export const test = base.extend<AuthFixtures>({
  // Student by default
  userToLogin: [studentUser, { option: true }],

  // The browser context starts with the saved session of userToLogin (no UI login in tests)
  storageState: async ({ userToLogin }, use) => {
    await use(userToLogin ? sessionFile(userToLogin.role) : undefined);
  },

  apiSession: async ({ context }, use) => {
    await use({ loginAs: (user) => signInViaApi(context.request, user) });
  },
});
