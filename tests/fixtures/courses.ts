import { createChapterTitle, createTestCourse } from '../data';
import { test as base } from './pages';

export type TestCourse = ReturnType<typeof createTestCourse> & { slug: string };

export type CourseFixtures = {
  // For courses created by the test itself: they are deleted in teardown even if the test failed
  courseTracker: { track: (slug: string) => void };
  // An unpublished course, deleted after the test. Needs userToLogin: adminUser.
  testCourse: TestCourse;
  // Title of a published chapter inside testCourse
  testChapter: string;
};

export const test = base.extend<CourseFixtures>({
  courseTracker: async ({ adminCourseEditPage }, use) => {
    const slugs: string[] = [];

    await use({ track: (slug) => void slugs.push(slug) });

    for (const slug of slugs) {
      await adminCourseEditPage.deleteCourseIfExists(slug);
    }
  },

  testCourse: async ({ adminCoursesPage, adminCourseEditPage }, use) => {
    const data = createTestCourse();
    const slug = await adminCoursesPage.createCourse({
      title: data.title,
      description: data.description,
      category: data.category,
      published: false,
    });

    await use({ slug, ...data });

    // Teardown runs even if the test failed
    await adminCourseEditPage.deleteCourseIfExists(slug);
  },

  testChapter: async ({ adminCourseEditPage, testCourse }, use) => {
    const title = createChapterTitle('1');

    await adminCourseEditPage.openBySlug(testCourse.slug);
    await adminCourseEditPage.addChapter(title, true);
    await adminCourseEditPage.expectChapterListed(title);
    await use(title);
  },
});
