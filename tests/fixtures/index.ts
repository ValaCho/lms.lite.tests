import { mergeTests } from '@playwright/test';
import { test as authTest } from './auth';
import { test as consoleTest } from './console';
import { test as pagesTest } from './pages';

export const test = mergeTests(authTest, consoleTest, pagesTest);
export { expect } from '@playwright/test';
