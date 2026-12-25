# lms.lite.tests

Playwright + TypeScript E2E tests for Dojo LMS Lite, a learning platform with a Ukrainian UI (Next.js).
Setup and commands for people are in `README.md`.

## Structure

- `app/api`, `app/config`, `app/utils`: API sign-in, environment variables, helpers.
- `app/ui/pages`, `app/ui/components`: page objects. Follow the `page-object-creator` skill.
- `tests/data` (`@data`): test data. `tests/fixtures` (`@fixtures`): fixtures.
- `tests/e2e/<area>/<kebab-case-name>.spec.ts`: tests. Areas: `auth`, `catalog`, `admin`, `learning`.
- `specs/`: test plans.

`app/` never imports from `tests/`.

## Test rules

- Import `test` and `expect` from `@fixtures`, never from `@playwright/test`.
- No `page.locator(...)` and no `new XPage(page)` in tests. Use the page fixtures from `tests/fixtures/pages.ts`.
- Assertions on the UI are `expect*` methods of pages and components. Only plain data, such as an API status, is
  asserted in the test.
- Title: `[E2E-0001] scenario name`. The ID is unique in the repo and never changes. Find the next free one with
  `grep -rn "E2E-" tests specs`.
- Tags: `{ tag: ['@e2e', '@<area>'] }`.
- Every logical step is an awaited `test.step`.
- One test per file for new tests. The files that already hold several tests stay as they are.
- No `waitForTimeout` and no `networkidle`.

## Users and data

- `test.use({ userToLogin })`: `studentUser` (default), `adminUser`, or `null` for a guest.
- A test that signs out uses `userToLogin: null` with `apiSession.loginAs(...)`: signing out revokes the session, and
  the saved ones are shared.
- `testCourse`, `testChapter` (need `adminUser`) and `enrolledStudent` (needs `null`) prepare data. A course created by
  the test itself goes to `courseTracker.track(slug)`, so it is deleted even if the test fails.
- The demo course `demo-playwright` is shared: do not edit or delete it.
- The application allows 20 sign-ins per email in 15 minutes and counts successful ones too, then answers 429. A full run
  signs the student in 5 times, so do not repeat full runs in a loop. Failed sign-ins use `unknownUserEmail()`.

## Application behaviour to know

- Leaving a page right after "Зберегти" races with the request. Use `save()`, which waits for "Збережено".
- Unexpected browser console errors fail the test. Allow expected ones with `allowedConsoleErrors`.
- The API accepts requests only with an `Origin` equal to the application's `APP_URL`, without a trailing slash.
- Known bug: "Скинути" in the catalog does not clear the category right away (`E2E-0017`, `test.fixme`).

## Before you finish

```bash
npm run typecheck
npm run lint
PLAYWRIGHT_HTML_OPEN=never npx playwright test <file> --project=chromium
```

The application must be running at `BASEURL`. Never print or commit `.env`.
