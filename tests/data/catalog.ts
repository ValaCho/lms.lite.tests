import { uniqueName } from '@app/utils/uniqueTitle';

export const DEMO_COURSE = {
  slug: 'demo-playwright',
  title: 'Перші кроки в автоматизації',
  category: 'Автоматизація',
};

export const searchData = {
  existingQuery: 'автоматизації',
  missingQuery: () => uniqueName('nonexistent'),
};
