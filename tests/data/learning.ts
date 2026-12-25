import { uniqueStamp } from '../../app/utils/unique';

export const learningData = {
  notesHeading: 'Від вимоги до перевірки',
  lastChapterHeading: 'Готово до практики',
  quizQuestion: 'Що перевіряє assert?',
  correctQuizAnswer: 'Відповідність результату очікуванню',
  wrongSolution: 'function solve(a, b) {\n  return a - b;\n}',
  correctSolution: 'function solve(a, b) {\n  return a + b;\n}',
  homework: () =>
    `Автотест ДЗ ${uniqueStamp()}: успішний вхід, неправильний пароль, порожній email.`,
};
