import { expect, type APIRequestContext } from '@playwright/test';
import { env } from '../config/env';

export type Credentials = { email: string; password: string };

// Logs in through the API: the session cookie is stored in the given request context.
// The API compares the Origin header with its own origin exactly (CSRF protection),
// so a trailing slash or a path in BASEURL must not get into the header.
export async function signInViaApi(
  request: APIRequestContext,
  { email, password }: Credentials,
): Promise<void> {
  const response = await request.post(new URL('/api/auth/sign-in', env.BASEURL).href, {
    headers: { Origin: new URL(env.BASEURL).origin },
    data: { email, password },
  });

  expect(response.status(), `API sign-in as ${email}`).toBe(200);
}
