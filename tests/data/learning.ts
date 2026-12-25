import { uniqueStamp } from '../../app/utils/uniqueTitle';

export const learningData = {
  notesHeading: 'Від вимоги до перевірки',
  lastChapterHeading: 'Готово до практики',
  quizTitle: 'Що перевіряє assert?',
  codeTitle: 'Сума двох чисел',
  codeTestsCount: 3,
  correctQuizAnswer: 'Відповідність результату очікуванню',
  wrongSolution: 'function solve(a, b) {\n  return a - b;\n}',
  correctSolution: 'function solve(a, b) {\n  return a + b;\n}',
  homeworkPending: 'Очікує перевірки',
  homeworkAccepted: 'Зараховано',
  homework: () =>
    `Автотест ДЗ ${uniqueStamp()}: успішний вхід, неправильний пароль, порожній email.`,
};
