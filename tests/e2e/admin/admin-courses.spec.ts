import { test } from '@fixtures';
import { adminUser, createTestCourse, markdown } from '@data';

test.use({ userToLogin: adminUser });

test.describe('Admin courses', () => {
  test('[E2E-0018] course without a title is not created', { tag: ['@e2e', '@admin'] }, async ({ adminCoursesPage }) => {
    const coursesBefore = await test.step('Open the courses list', async () => {
      await adminCoursesPage.open();
      return adminCoursesPage.countCourses();
    });

    await test.step('Course with an empty title is not created', async () => {
      await adminCoursesPage.newCourseForm.submit();
      await adminCoursesPage.newCourseForm.expectTitleInvalid('valueMissing');
      await adminCoursesPage.expectCoursesCount(coursesBefore);
    });
  });

  test('[E2E-0029] new course is a draft and is not visible in the catalog', { tag: ['@e2e', '@admin'] }, async ({
    adminCoursesPage,
    catalogPage,
    courseTracker,
  }) => {
    const data = createTestCourse();

    await test.step('Create a course: it is not published by default', async () => {
      await adminCoursesPage.open();
      await adminCoursesPage.newCourseForm.fill({
        title: data.title,
        description: data.description,
        category: data.category,
      });
      await adminCoursesPage.newCourseForm.expectNotPublished();
      await adminCoursesPage.newCourseForm.submit();
      // Deleted by the fixture after the test
      courseTracker.track(await adminCoursesPage.waitForCreatedCourse());
    });

    await test.step('The course is in the admin list', async () => {
      await adminCoursesPage.open();
      await adminCoursesPage.expectCourseListed(data.title);
    });

    await test.step('The draft is not in the catalog', async () => {
      await catalogPage.open();
      await catalogPage.courseByTitle(data.title).expectAbsent();
    });
  });

  test('[E2E-0030] delete a course', { tag: ['@e2e', '@admin'] }, async ({
    adminCoursesPage,
    adminCourseEditPage,
    testCourse,
  }) => {
    await test.step('Delete the course', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.deleteCourse();
    });

    await test.step('The course is no longer in the admin list', async () => {
      await adminCoursesPage.open();
      await adminCoursesPage.expectCourseNotListed(testCourse.title);
    });
  });

  test('[E2E-0019] publish and edit a course with Markdown rendering', { tag: ['@e2e', '@admin'] }, async ({
    adminCourseEditPage,
    catalogPage,
    coursePage,
    testCourse,
  }) => {
    const md = markdown(testCourse.stamp);
    const newTitle = `${testCourse.title} (ред.)`;

    await test.step('Publish the course: it appears in the catalog', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.saveSettings({ published: true });

      await catalogPage.open();
      await catalogPage.courseByTitle(testCourse.title).expectVisible();
      await catalogPage.expectCategoryAvailable(testCourse.category);
    });

    await test.step('Edit the title and description, Markdown is rendered', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.saveSettings({ title: newTitle, description: md.description });

      await coursePage.openBySlug(testCourse.slug);
      await coursePage.expectTitle(newTitle);
      await coursePage.expectDescriptionHeading(md.heading);
    });
  });
});
