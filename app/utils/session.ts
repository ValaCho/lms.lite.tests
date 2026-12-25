import path from 'node:path';

export type UserRole = 'student' | 'admin';

export const sessionFile = (role: UserRole): string =>
  path.resolve(__dirname, '../../.auth', `${role}.json`);
