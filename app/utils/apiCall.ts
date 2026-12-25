import type { Page } from '@playwright/test';

// What a test needs to know about an API call made by the UI
export type ApiCall = {
  status: number;
  request: unknown;
  response: unknown;
};

// Runs a UI action and captures the POST request it triggers
export async function captureApiCall(
  page: Page,
  urlPart: string,
  action: () => Promise<void>,
): Promise<ApiCall> {
  const [response] = await Promise.all([
    page.waitForResponse((r) => r.request().method() === 'POST' && r.url().includes(urlPart)),
    action(),
  ]);

  // Passwords must not leak into assertion diffs and CI reports
  const { password: _password, ...request } = response.request().postDataJSON() ?? {};

  return {
    status: response.status(),
    request,
    response: await response.json().catch(() => null),
  };
}
