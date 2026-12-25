import { mergeTests } from '@playwright/test';
import { test as authTest } from './auth';
import { test as consoleTest } from './console';
import { test as studentsTest } from './students';

export const test = mergeTests(authTest, consoleTest, studentsTest);
export { expect } from '@playwright/test';
