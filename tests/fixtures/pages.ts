import { test as base } from '@playwright/test';
import {
  AdminChapterEditPage,
  AdminCourseEditPage,
  AdminCoursesPage,
  ChapterPage,
  CoursePage,
  CoursesCatalogPage,
  DashboardPage,
  SignInPage,
  SignUpPage,
} from '../../app/ui/pages';

// Only pages are registered here: components are reached through their page
export type PageFixtures = {
  adminChapterEditPage: AdminChapterEditPage;
  adminCourseEditPage: AdminCourseEditPage;
  adminCoursesPage: AdminCoursesPage;
  catalogPage: CoursesCatalogPage;
  chapterPage: ChapterPage;
  coursePage: CoursePage;
  dashboardPage: DashboardPage;
  signInPage: SignInPage;
  signUpPage: SignUpPage;
};

export const test = base.extend<PageFixtures>({
  adminChapterEditPage: async ({ page }, use) => {
    await use(new AdminChapterEditPage(page));
  },
  adminCourseEditPage: async ({ page }, use) => {
    await use(new AdminCourseEditPage(page));
  },
  adminCoursesPage: async ({ page }, use) => {
    await use(new AdminCoursesPage(page));
  },
  catalogPage: async ({ page }, use) => {
    await use(new CoursesCatalogPage(page));
  },
  chapterPage: async ({ page }, use) => {
    await use(new ChapterPage(page));
  },
  coursePage: async ({ page }, use) => {
    await use(new CoursePage(page));
  },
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
