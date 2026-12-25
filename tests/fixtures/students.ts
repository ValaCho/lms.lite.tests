import { AdminCourseEditPage } from '../../app/ui/pages';
import { sessionFile } from '../../app/utils/session';
import { adminUser, createUniqueUser, DEMO_COURSE, type NewUser } from '../data';
import { test as base } from './courses';

export type StudentFixtures = {
  // A new student who is signed in and enrolled in the demo course. Needs userToLogin: null.
  enrolledStudent: NewUser;
  // Admin course page in a separate browser session, for tests where the main user is a student
  reviewerCourseEditPage: AdminCourseEditPage;
};

export const test = base.extend<StudentFixtures>({
  enrolledStudent: async ({ signUpPage, dashboardPage, coursePage }, use) => {
    const user = createUniqueUser();

    await signUpPage.openFromHome();
    await signUpPage.signUp(user);
    await dashboardPage.expectUrl(/\/dashboard/);

    await coursePage.openBySlug(DEMO_COURSE.slug);
    await coursePage.enroll();
    await use(user);
  },

  reviewerCourseEditPage: async ({ browser, baseURL }, use) => {
    const context = await browser.newContext({ baseURL, storageState: sessionFile(adminUser.role) });

    await use(new AdminCourseEditPage(await context.newPage()));
    await context.close();
  },
});
