import type { Credentials } from '../../app/api/authApi';
import { env } from '../../app/config/env';
import type { UserRole } from '../../app/utils/session';
import { uniqueStamp } from '../../app/utils/uniqueTitle';

// Seeded users with a saved session: test.use({ userToLogin: adminUser })
export type SeededUser = Credentials & { role: UserRole };
export type NewUser = Credentials & { name: string };

export const adminUser: SeededUser = {
  role: 'admin',
  email: 'admin@dojo.test',
  password: env.ADMIN_PASSWORD,
};

export const studentUser: SeededUser = {
  role: 'student',
  email: 'student@dojo.test',
  password: env.STUDENT_PASSWORD,
};

export const createUniqueUser = (overrides: Partial<NewUser> = {}): NewUser => {
  const stamp = uniqueStamp();

  return {
    name: `E2E User ${stamp}`,
    email: `e2e-signup-${stamp}@dojo.test`,
    password: `Test-${stamp}!`,
    ...overrides,
  };
};
