import { test as setup } from '@playwright/test';
import { signInViaApi } from '../app/api/authApi';
import { sessionFile } from '../app/utils/session';
import { adminUser, studentUser } from './data';

// Logs in through the API once per run and saves the session cookies for the tests
[studentUser, adminUser].forEach((user) => {
  setup(`authenticate as ${user.role} via API`, async ({ request }) => {
    await signInViaApi(request, user);
    await request.storageState({ path: sessionFile(user.role) });
  });
});
