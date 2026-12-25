import { test as base } from '@playwright/test';
import { signInViaApi } from '@app/api/authApi';
import { sessionFile } from '@app/utils/session';
import { studentUser, type SeededUser } from '../data';

export type AuthFixtures = {
  userToLogin: SeededUser | null;

  apiSession: { loginAs: (user: SeededUser) => Promise<void> };
};

export const test = base.extend<AuthFixtures>({
  userToLogin: [studentUser, { option: true }],

  storageState: async ({ userToLogin }, use) => {
    await use(userToLogin ? sessionFile(userToLogin.role) : undefined);
  },

  apiSession: async ({ context }, use) => {
    await use({ loginAs: (user) => signInViaApi(context.request, user) });
  },
});
