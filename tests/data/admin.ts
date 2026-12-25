import { uniqueName } from '../../app/utils/uniqueTitle';
import { studentUser } from './users';

export const createTestCourse = () => {
  const stamp = uniqueName('course');

  return {
    stamp,
    title: `AT-${stamp}`,
    description: 'Курс створено автотестом',
    category: `AT-${stamp}`,
  };
};

export const createChapterTitle = (suffix: string) => uniqueName(`Розділ ${suffix}`);

export const markdown = (stamp: string) => ({
  heading: `Заголовок ${stamp}`,
  description: `## Заголовок ${stamp}\n\nОпис після редагування.`,
  notesHeading: `Конспект ${stamp}`,
  notes: `# Конспект ${stamp}\n\nТекст конспекту.`,
  homework: `ДЗ ${stamp}`,
});

export const exerciseData = (stamp: string) => ({
  quiz: {
    title: `Квіз ${stamp}`,
    prompt: 'Скільки буде 2 + 2?',
    options: JSON.stringify(['3', '4', '5']), // the field accepts a JSON array of strings
    answer: '1', // index of the correct option, zero-based -> "4"
  },
  code: {
    title: `Код ${stamp}`,
    prompt: 'Поверніть добуток a * b.',
    starter: 'function solve(a, b) {\n  // AT starter\n}',
    // JSON array of checks: solve(...input) === expected
    tests: JSON.stringify([
      { input: [2, 3], expected: 6 },
      { input: [4, 5], expected: 20 },
    ]),
  },
});

export const memberData = {
  invalidEmail: 'not-an-email',
  studentEmail: studentUser.email,
};

export const invalidVideoUrl = 'not-a-url';
export const validVideoUrl = 'https://www.youtube.com/';
