import { expect, type APIRequestContext } from '@playwright/test';
import { env } from '@app/config/env';

export type Credentials = { email: string; password: string };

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
