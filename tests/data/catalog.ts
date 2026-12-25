import { uniqueName } from '../../app/utils/uniqueTitle';

/** Demo course that already exists on the site (read-only - do not modify). */
export const DEMO_COURSE = {
  slug: 'demo-playwright',
  title: 'Перші кроки в автоматизації',
  category: 'Автоматизація',
};

export const searchData = {
  existingQuery: 'автоматизації',
  missingQuery: () => uniqueName('nonexistent'),
};
