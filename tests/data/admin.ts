import { uniqueName } from '@app/utils/uniqueTitle';

export const createTestCourse = () => {
  const stamp = uniqueName('course');

  return {
    stamp,
    title: `Smile course -${stamp}`,
    description: 'Курс створено автотестом',
    category: `Test-${stamp}`,
  };
};

export const createChapterTitle = (suffix: string) => uniqueName(`Розділ ${suffix}`);

export const markdown = (stamp: string) => ({
  heading: `Заголовок ${stamp}`,
  description: `## Заголовок ${stamp}\n\nОпис після редагування.`,
});

export const exerciseData = (stamp: string) => ({
  quiz: {
    title: `Квіз ${stamp}`,
    prompt: 'Скільки буде 2 + 2?',
    options: JSON.stringify(['3', '4', '5']),
    answer: '1',
  },
  code: {
    title: `Код ${stamp}`,
    prompt: 'Поверніть добуток a * b.',
    starter: 'function solve(a, b) {\n  // AT starter\n}',
    tests: JSON.stringify([
      { input: [2, 3], expected: 6 },
      { input: [4, 5], expected: 20 },
    ]),
  },
});
