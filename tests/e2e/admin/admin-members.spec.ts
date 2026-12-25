import { test } from '@fixtures';
import { adminUser, memberData } from '@data';

test.use({ userToLogin: adminUser });

test.describe('Course members', () => {
  test('[E2E-0022] email validation, granting and revoking access', { tag: ['@e2e', '@admin'] }, async ({
    adminCourseEditPage,
    testCourse,
  }) => {
    await test.step('Open the course', async () => {
      await adminCourseEditPage.openBySlug(testCourse.slug);
    });

    await test.step('Invalid email is blocked by native validation', async () => {
      await adminCourseEditPage.addMember(memberData.invalidEmail);
      await adminCourseEditPage.expectMemberEmailInvalid('typeMismatch');
    });

    await test.step('Add a student to the course', async () => {
      await adminCourseEditPage.addMember(memberData.studentEmail);
      await adminCourseEditPage.expectMembersCount(1);
      await adminCourseEditPage.memberByEmail(memberData.studentEmail).expectVisible();
    });

    await test.step('Revoke the access', async () => {
      await adminCourseEditPage.memberByEmail(memberData.studentEmail).revokeAccess();
      await adminCourseEditPage.expectMembersCount(0);
      await adminCourseEditPage.memberByEmail(memberData.studentEmail).expectAbsent();
    });
  });
});
