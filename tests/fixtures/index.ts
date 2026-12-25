import { mergeTests } from '@playwright/test';
import { test as authTest } from './auth';
import { test as consoleTest } from './console';
import { test as studentsTest } from './students';

// studentsTest already includes the page and course fixtures (pages.ts, courses.ts)
export const test = mergeTests(authTest, consoleTest, studentsTest);
export { expect } from '@playwright/test';
