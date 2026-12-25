import type { ValidityKind } from '../../app/utils/validation';
import { uniqueStamp } from '../../app/utils/uniqueTitle';
import type { NewUser } from './users';

export const SESSION_COOKIE = 'dojo_session';

export const authTexts = {
  studentRole: 'Студент',
  invalidCredentialsError: 'Неправильний email або пароль',
  duplicateEmailError: 'Цей email уже зареєстровано',
  welcome: (name: string) => `Вітаємо, ${name}`,
};

// The server allows 20 sign-ins per email in 15 minutes, successful ones included, then answers 429.
// Failed-login tests use a throwaway email so they do not spend the limit of the shared accounts.
export const unknownUserEmail = () => `e2e-unknown-${uniqueStamp()}@dojo.test`;

export const wrongPassword = () => `wrong-${uniqueStamp()}`;

// DDT: pages that a guest (no session) must not see
export const protectedPages = [
  { id: 'E2E-0008', title: 'dashboard', path: '/dashboard' },
  { id: 'E2E-0009', title: 'admin courses', path: '/admin/courses' },
];

// DDT: sign-up input that the browser must block
export const invalidSignUpCases: {
  id: string;
  title: string;
  overrides: Partial<NewUser>;
  field: keyof NewUser;
  violation: ValidityKind;
}[] = [
  { id: 'E2E-0010', title: 'empty name', overrides: { name: '' }, field: 'name', violation: 'valueMissing' },
  { id: 'E2E-0011', title: 'one-character name', overrides: { name: 'A' }, field: 'name', violation: 'tooShort' },
  { id: 'E2E-0012', title: 'empty email', overrides: { email: '' }, field: 'email', violation: 'valueMissing' },
  { id: 'E2E-0013', title: 'malformed email', overrides: { email: 'not-an-email' }, field: 'email', violation: 'typeMismatch' },
  { id: 'E2E-0014', title: 'empty password', overrides: { password: '' }, field: 'password', violation: 'valueMissing' },
  { id: 'E2E-0015', title: 'password shorter than 8 characters', overrides: { password: 'Short1!' }, field: 'password', violation: 'tooShort' },
];
