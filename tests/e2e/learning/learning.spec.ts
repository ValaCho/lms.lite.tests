import { test, expect } from '@fixtures';
import { DEMO_COURSE, learningData } from '@data';

// Each test works with a new student (enrolledStudent)
test.use({ userToLogin: null });

test.describe('Student learning', () => {
  test('[E2E-0023] chapter tabs, quiz and JS exercise', { tag: ['@e2e', '@learning'] }, async ({
    coursePage,
    chapterPage,
    enrolledStudent: _student,
  }) => {
    const quiz = chapterPage.exerciseByTitle(learningData.quizTitle);
    const code = chapterPage.exerciseByTitle(learningData.codeTitle);

    await test.step('Open the chapter: notes tab is selected by default', async () => {
      await coursePage.startLearning();
      await chapterPage.expectTabSelected('Конспект');
      await chapterPage.expectNotesHeading(learningData.notesHeading);
    });

    await test.step('Switch to the homework tab', async () => {
      await chapterPage.selectTab('ДЗ');
      await chapterPage.expectTabSelected('ДЗ');
      await chapterPage.expectHomeworkFormVisible();
    });

    await test.step('Switch to the exercises tab', async () => {
      await chapterPage.selectTab('Вправи');
      await quiz.expectVisible();
      await code.expectRunTestsAvailable();
    });

    await test.step('Quiz: the button is disabled until an option is chosen, then the answer is correct', async () => {
      await quiz.expectCheckAnswerDisabled();
      await quiz.chooseAnswer(learningData.correctQuizAnswer);
      await quiz.expectCheckAnswerEnabled();

      const apiCall = await quiz.checkAnswerAndCaptureApiCall();

      expect(apiCall.status).toBe(200);
      expect(apiCall.response).toEqual({ passed: true });
      await quiz.expectAnswerCorrect();
    });

    await test.step('JS exercise: a wrong solution fails the tests', async () => {
      await code.runCode(learningData.wrongSolution);
      await code.expectTestFailed(1);
    });

    await test.step('JS exercise: a correct solution passes all the tests', async () => {
      await code.runCode(learningData.correctSolution);
      await code.expectAllTestsPassed(learningData.codeTestsCount);
    });
  });

  test('[E2E-0024] submit homework', { tag: ['@e2e', '@learning'] }, async ({
    coursePage,
    chapterPage,
    enrolledStudent: _student,
  }) => {
    await test.step('Open the homework tab', async () => {
      await coursePage.startLearning();
      await chapterPage.selectTab('ДЗ');
    });

    await test.step('Empty answer is blocked: the field is required', async () => {
      await chapterPage.submitHomework('');
      await chapterPage.expectHomeworkInvalid('valueMissing');
      await chapterPage.expectHomeworkNotSubmitted();
    });

    await test.step('A filled answer is sent to the API and waits for review', async () => {
      const answer = learningData.homework();
      const apiCall = await chapterPage.submitHomeworkAndCaptureApiCall(answer);

      expect(apiCall.status).toBe(200);
      expect(apiCall.request).toEqual({ content: answer });
      expect(apiCall.response).toEqual({ ok: true });
      await chapterPage.expectHomeworkStatus(learningData.homeworkPending);
    });
  });

  test('[E2E-0025] chapter is marked as read; navigation between chapters', { tag: ['@e2e', '@learning'] }, async ({
    coursePage,
    chapterPage,
    enrolledStudent: _student,
  }) => {
    await test.step('Mark the chapter as read', async () => {
      await coursePage.startLearning();
      await chapterPage.markAsRead();
      await chapterPage.expectRead();
    });

    await test.step('The mark is stored on the server, not only in the page state', async () => {
      await chapterPage.reload();
      await chapterPage.expectRead();
    });

    await test.step('Go to the next (last) chapter', async () => {
      await chapterPage.goToNextChapter();
      await chapterPage.expectNotesHeading(learningData.lastChapterHeading);
      await chapterPage.expectLastChapter();
    });

    await test.step('Go to the results', async () => {
      await chapterPage.goToResults();
      await chapterPage.expectUrl(/\/dashboard/);
    });
  });

  // A chapter is completed when everything is done: notes read, all exercises done
  test('[E2E-0026] progress: chapter is completed after homework is accepted', { tag: ['@e2e', '@learning'] }, async ({
    coursePage,
    chapterPage,
    dashboardPage,
    reviewerCourseEditPage,
    enrolledStudent,
  }) => {
    const courseProgress = dashboardPage.courseByTitle(DEMO_COURSE.title);

    await test.step('A new student has no completed chapters', async () => {
      await dashboardPage.open();
      await courseProgress.expectCompletedChapters(0);
    });

    await test.step('The student reads the notes and does the exercises', async () => {
      const quiz = chapterPage.exerciseByTitle(learningData.quizTitle);
      const code = chapterPage.exerciseByTitle(learningData.codeTitle);

      await coursePage.openBySlug(DEMO_COURSE.slug);
      await coursePage.startLearning();
      await chapterPage.markAsRead();

      await chapterPage.selectTab('Вправи');
      await quiz.chooseAnswer(learningData.correctQuizAnswer);
      await quiz.checkAnswer();
      await quiz.expectDone();
      await code.runCode(learningData.correctSolution);
      await code.expectDone();
    });

    await test.step('The student submits the homework', async () => {
      await chapterPage.selectTab('ДЗ');
      await chapterPage.submitHomework(learningData.homework());
      await chapterPage.expectHomeworkStatus(learningData.homeworkPending);
    });

    await test.step('Until the homework is reviewed, the chapter is not completed', async () => {
      await dashboardPage.open();
      await courseProgress.expectCompletedChapters(0);
    });

    await test.step('Admin accepts the homework', async () => {
      const homework = reviewerCourseEditPage.homeworkByStudent(enrolledStudent.name);

      await reviewerCourseEditPage.openBySlug(DEMO_COURSE.slug);
      await homework.review('Зараховано');
      await homework.expectStatus(learningData.homeworkAccepted);
    });

    await test.step('The chapter is now completed', async () => {
      await dashboardPage.open();
      await courseProgress.expectCompletedChapters(1);
    });
  });
});
