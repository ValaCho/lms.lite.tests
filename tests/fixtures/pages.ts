import { test as base } from '@playwright/test';
import { DashboardPage, SignInPage, SignUpPage } from '../../app/ui/pages';

// Only pages are registered here: components are reached through their page
export type PageFixtures = {
  dashboardPage: DashboardPage;
  signInPage: SignInPage;
  signUpPage: SignUpPage;
};

export const test = base.extend<PageFixtures>({
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
});
