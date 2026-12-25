---
name: page-object-creator
description: Create or extend Page Objects, Components and Modals for the Playwright project in this repo, using a component-based structure (app/ui/pages, app/ui/modals, app/ui/components) and composition. Use when the user asks for a new page class, page methods or locators, or for a reusable UI block (header, footer, course card, exercise card, homework submission, course/chapter form, collapsible section) or a modal/dialog, or when a page object duplicates locators that belong to a shared block.
---

# Page Object creator (component-based)

The LMS UI is built from repeated blocks: every page has the same header and footer, cards repeat in the catalog and
on the dashboard, and the same course and chapter forms are used to create and to edit. Model the UI the same way:
**pages are composed of components and modals**, and each block is described exactly once.

Read the references in this skill's folder before writing code and match their style:

| File | Shows |
| --- | --- |
| `references/ExamplePage.md` | `BasePage` with header/footer, and pages that compose components |
| `references/ExamplePageLocators.md` | Locators classes for pages (scoped to `page`) and components (scoped to `root`) |

## Folder structure

```text
app/ui/
  components/
    BaseComponent.ts
    BaseForm.ts                   # extends BaseComponent: submit() and save()
    index.ts                      # barrel: base classes + every component folder
    Header/
      Header.ts
      HeaderLocators.ts
    CourseForm/
      CourseForm.ts
      CourseFormLocators.ts
      CourseForm.types.ts         # optional, only when there are types
    CourseCard/ ...
  modals/                         # does not exist yet, see "Current state of the repo"
    BaseModal.ts                  # extends BaseComponent
    index.ts
    <Name>Modal/ ...
  pages/
    BasePage.ts                   # owns header + footer
    StaticPage.ts                 # BasePage + url and open(), for pages with a constant address
    index.ts
    CoursesCatalogPage/
      CoursesCatalogPage.ts
      CoursesCatalogPageLocators.ts
```

- One folder per class, named after the class: `<Name>.ts`, `<Name>Locators.ts`, optional `<Name>.types.ts`.
  No `index.ts` inside class folders. Pages end in `Page`, modals end in `Modal`, components have no suffix (`Header`, `CourseCard`,
  `ExerciseForm`).
- Each layer has a barrel (`components/index.ts`, `modals/index.ts`, `pages/index.ts`) that re-exports its base class
  and every class by its file path (`./Header/Header`). Export types with `export type`.
- Path aliases in `tsconfig.json` (`compilerOptions.paths`): `@fixtures`, `@data` and `@app/*`. Use
  `@app/...` across areas (`@app/ui/components`, `@app/utils/dialog`) and relative paths for neighbours (`../BasePage`). `include` already covers `app/**/*.ts`.

> **Current state of the repo (check before relying on it):** `pages/` and `components/` exist. `modals/` does
> not: the LMS has no modal windows, only native `confirm()` dialogs. For those call
> `acceptNextDialog(page)` from `app/utils/dialog.ts` before the click. Create `modals/` (base class, barrel)
> the first time a real modal appears in the UI.

## Dependency rules (prevents import cycles)

```text
pages  ──►  modals  ──►  components
  └───────────────────────►┘
```

- Pages may use modals and components; modals may use components; components may use other components.
  **Never import upward** (a component never imports a modal or page; a modal never imports a page).
- Inside `app/ui`, import another layer through its barrel with the alias (`@app/ui/components`,
  `@app/ui/modals`). Within a layer, import files directly (`./HeaderLocators`, `../BaseComponent`,
  `../CollapsibleSection/CollapsibleSection`) — never your own layer's barrel.
- `app/` never imports from `tests/`.
- Tests use the `@fixtures` and `@data` aliases; fixtures import pages from `@app/ui/pages`.

## When to extract a component or modal

Extract when **any** of these is true:

1. The block appears on 2+ pages (header, footer, course form, chapter form, collapsible section).
2. The block repeats within one page (course cards, exercise cards, homework submissions).
3. It is a dialog with an open/close lifecycle → **modal** (overlay over the page, opened by an action, has a close
   button/Escape). Everything else embedded in the layout is a **component**.

Keep a locator in the page's own Locators class when it exists only on that page and does not repeat (e.g. the
search input of the catalog). Do not create speculative components for single-use elements.

If you touch a page that still holds a shared block's locators, move them into the component/modal and keep
the page's public methods working by delegating — existing tests must not change unless the user asked for it.
Mention any remaining duplicates you saw in your reply instead of refactoring unrelated pages.

## Composition rules

- `BaseComponent` holds a `root: Locator`. Every locator of a component is built **from `root`**, never from `page`,
  so the same class works for any instance (the 3rd course card, the header on any page).
- Constructors:
  - **Singleton** components and modals take `Page` and choose their own root: `super(page.locator('header'))`.
  - **Repeatable** components take the `root: Locator` of one instance: `new CourseCard(cardLocator)`.
- A page with a constant address extends `StaticPage` (`url` + `open()`). A page whose address has a slug or an id extends
  `BasePage` and gets its own method (`openBySlug(slug)`), so nobody can open the wrong page with `open()`.
- `BasePage` creates `header` and `footer` once; every page inherits them (`dashboardPage.header.expectSignedIn()`).
- A page exposes the components/modals it contains as **`readonly` public fields** named after the block in
  camelCase (`newCourseForm`, `settingsForm`, `newChapterSection`). Tests reach them through the page:
  `adminCoursesPage.newCourseForm.submit()`.
- Repeatable components are returned by **page methods**, not stored as fields, because the instance depends on data:
  `courseByTitle(title: string): CourseCard`, `exerciseByTitle(title: string): ExerciseCard`. The page
  keeps the list locator (`courseCards`) and narrows it with `.filter({ has: ... })` / `.nth()`.
- A form component extends `BaseForm`. Use `save()` when the page stays open: it waits for "Збережено", so the next
  navigation does not race with the request. Use `submit()` for invalid data and for forms that open another page.
- A page action that opens a modal may return it for fluent use, but the field remains the source of truth.
- Components and modals are **not** registered as fixtures — they are reached through their owning page. Only pages
  go into `tests/fixtures/pages.ts`.
- Do not wrap a component method in a pass-through page method just to shorten the call. Add a page method only when
  it combines steps (`saveSettings`: fill the form → save).

## Locators

- The site has **no `data-test` attributes**. Use ids, classes, `name` attributes, and `getByRole`/`getByText`
  where they are stable. Leave the comment `// The site has no data-test attributes, so ids/classes/names are used.`
  at the top of each Locators class.
- Locators classes contain only `readonly` `Locator` fields assigned in the constructor. Page locators take
  `page: Page`; component and modal locators take `root: Locator`.
- Name fields after element + kind: `signInLink`, `searchInput`, `titleLink`, `submitButton`, `courseCards`.
- Value-dependent locators are not fields; keep the list and narrow it inside a method.
- Prefer stable hooks (`#main`, `form.filters`, `article.card`, `details.section`, `input[name="title"]`) over
  layout classes (`.two-col`, `.stack`, `.split`). Verify new roots live.
- A submit button shows "Зачекайте…" while the request runs, so never find a form by the text of its button. Use the
  heading of its panel.

## Methods

- Name methods for what the user does: `signIn`, `enroll`, `addChapter`, `filterByCategory`, `signOut`.
- Assertions start with `expect`, return `Promise<void>`, and use web-first assertions (`toBeVisible`, `toHaveText`,
  `toContainText`, `toHaveCount`, `toHaveURL`). Never return booleans from `isVisible()` for tests to assert.
- Native HTML5 validation is asserted with `expectFieldInvalid(field, kind)` from `app/utils/validation.ts`.
- Modal open/closed is asserted with `toBeVisible()` / `toBeHidden()` on the root, not with state classes.
- Getters return what the UI shows as strings; counts and totals that tests compare are returned as numbers.
- When a test needs the status or body of an API call made by the UI, use `captureApiCall` from
  `app/utils/apiCall.ts` and return `ApiCall`.
- After an action that reloads the whole page (the catalog filters), wait for the new URL with `waitForURL`. Leaving a
  page that is still loading makes Next.js report "Connection closed" in the console, and the test fails.
- No `waitForTimeout`, no `networkidle` (ESLint errors).
- Don't hardcode test data (users, course names) in page objects; tests pass it in from `tests/data/`.

## Workflow

1. Read the existing pages and components of the area.
2. Inspect the live page with `playwright-cli` (named session, e.g. `-s=po`, `close` it at the end). Its browser
   does not use `playwright.config.ts`, so pass the full URL. Identify the blocks on the page and check which
   already exist in `app/ui/components/` and `app/ui/modals/`.
3. Create missing components/modals first (bottom-up): base class if missing → Locators → class
   → layer barrel.
4. Create or update the page: Locators for page-only elements, `readonly` fields for composed blocks, methods.
   Update `app/ui/pages/index.ts`.
5. Register every **new page** in `tests/fixtures/pages.ts` (import, `PageFixtures` member, fixture). Components and
   modals are not registered.
6. Run `npm run typecheck` and `npx eslint app`. If a test uses the code, run
   `PLAYWRIGHT_HTML_OPEN=never npx playwright test <file> --project=chromium` and report the result; otherwise say the
   locators are unchecked against the live site.
7. Don't edit tests, unrelated pages or config unless the user asked. In your reply, list the components/modals you
   created or reused, and any duplicates you noticed but left alone.
