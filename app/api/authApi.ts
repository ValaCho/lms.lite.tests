import { expect, type APIRequestContext } from '@playwright/test';
import path from 'node:path';
import { env } from '@app/config/env';

export type Credentials = { email: string; password: string };

export type UserRole = 'student' | 'admin';

// Where the signed-in session of each role is saved
export const sessionFile = (role: UserRole): string =>
  path.resolve(__dirname, '../../.auth', `${role}.json`);

export async function signInViaApi(
  request: APIRequestContext,
  { email, password }: Credentials,
): Promise<void> {
  const response = await request.post(new URL('/api/auth/sign-in', env.BASEURL).href, {
    headers: { Origin: new URL(env.BASEURL).origin },
    data: { email, password },
  });

  expect(response.status(), `Sign-in as ${email}`).toBe(200);
}
