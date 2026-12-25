import path from 'node:path';

export type UserRole = 'student' | 'admin';

// Saved browser sessions (cookies) created once per run by tests/auth.setup.ts; the folder is in .gitignore
export const sessionFile = (role: UserRole): string =>
  path.resolve(__dirname, '../../.auth', `${role}.json`);
