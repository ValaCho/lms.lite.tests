import { test } from '@fixtures';
import { adminUser, exerciseData } from '@data';

test.use({ userToLogin: adminUser });

test.describe('Admin exercises', () => {
  test('[E2E-0021] add, display and delete QUIZ and CODE exercises', { tag: ['@e2e', '@admin'] }, async ({
    adminCourseEditPage,
    adminChapterEditPage,
    chapterPage,
    testCourse,
    testChapter,
  }) => {
    const data = exerciseData(testCourse.stamp);

    await test.step('Add a QUIZ exercise and see it as a student would', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.openChapter(testChapter);
      await adminChapterEditPage.addQuiz(data.quiz);
      await adminChapterEditPage.expectExercisesCount(1);

      await adminChapterEditPage.preview();
      await chapterPage.selectTab('Вправи');
      const quiz = chapterPage.exerciseByTitle(data.quiz.title);
      await quiz.expectQuizOptionsCount(3);
      await quiz.expectCheckAnswerDisabled();
    });

    await test.step('Add a CODE exercise and see it as a student would', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.openChapter(testChapter);
      await adminChapterEditPage.addCode(data.code);
      await adminChapterEditPage.expectExercisesCount(2);

      await adminChapterEditPage.preview();
      await chapterPage.selectTab('Вправи');
      const code = chapterPage.exerciseByTitle(data.code.title);
      await code.expectCode(data.code.starter);
      await code.expectRunTestsAvailable();
    });

    await test.step('Delete the QUIZ exercise (chapter and course are removed by the fixture)', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
      await adminCourseEditPage.openChapter(testChapter);
      await adminChapterEditPage.deleteExercise(data.quiz.title);
      await adminChapterEditPage.expectExercisesCount(1);
    });
  });
});
