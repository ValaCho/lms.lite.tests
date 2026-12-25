import { test } from '@fixtures';
import { adminUser, createChapterTitle, invalidVideoUrl, markdown, validVideoUrl } from '@data';

test.use({ userToLogin: adminUser });

test.describe('Admin chapters', () => {
  test('[E2E-0020] published chapter is visible, draft is not; chapter order and content', { tag: ['@e2e', '@admin'] }, async ({
    studentCoursePage,
    adminCourseEditPage,
    adminChapterEditPage,
    chapterPage,
    testCourse,
  }) => {
    const ch1 = createChapterTitle('1');
    const ch2 = createChapterTitle('2');
    const md = markdown(testCourse.stamp);

    await test.step('Add a published chapter and a draft', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.addChapter(ch1, true);
      await adminCourseEditPage.expectChapterListed(ch1);
      await adminCourseEditPage.addChapter(ch2, false);
      await adminCourseEditPage.expectChapterListed(ch2);
    });

    await test.step('Student sees the published chapter but not the draft', async () => {
      await adminCourseEditPage.saveSettings({ published: true });
      await studentCoursePage.openBySlug(testCourse.slug);
      await studentCoursePage.expectChapterListed(ch1);
      await studentCoursePage.expectChapterNotListed(ch2);
    });

    await test.step('Reorder chapters', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.expectChaptersOrder([ch1, ch2]);
      await adminCourseEditPage.moveChapterDown(ch1);
      await adminCourseEditPage.expectChaptersOrder([ch2, ch1]);
    });

    await test.step('Invalid video URL is blocked by validation', async () => {
      await adminCourseEditPage.openChapter(ch1);
      await adminChapterEditPage.contentForm.fill({ video: invalidVideoUrl });
      await adminChapterEditPage.contentForm.submit();
      await adminChapterEditPage.contentForm.expectVideoInvalid('typeMismatch');
    });

    await test.step('Save notes and homework and check them in the preview', async () => {
      await adminChapterEditPage.contentForm.fill({
        video: validVideoUrl,
        notes: md.notes,
        homework: md.homework,
      });
      await adminChapterEditPage.contentForm.save();

      await adminChapterEditPage.preview();
      await chapterPage.expectNotesHeading(md.notesHeading);
      await chapterPage.selectTab('ДЗ');
      await chapterPage.expectTabText(md.homework);
    });
  });
});
