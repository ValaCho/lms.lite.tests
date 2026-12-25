import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default defineConfig(
  {
    ignores: [
      '**/node_modules/',
      '**/playwright-report/',
      '**/test-results/',
      '**/.auth/',
      // The application under test is checked out here on CI; it is not our code
      'lms-app/',
    ],
  },

  tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
    },
  },

  // Page objects and tests: no sleeps and no networkidle
  {
    files: ['app/**/*.ts', 'tests/**/*.ts'],
    plugins: { playwright },
    rules: {
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-networkidle': 'error',
      'playwright/no-useless-await': 'warn',
    },
  },

  {
    files: ['tests/**/*.ts'],
    plugins: { playwright },
    rules: {
      // Assertions live in the expect* methods of page objects and components
      'playwright/expect-expect': [
        'warn',
        { assertFunctionNames: ['signInViaApi'], assertFunctionPatterns: ['^expect[A-Z].*'] },
      ],
      'playwright/no-conditional-in-test': 'warn',
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'warn',
      'playwright/valid-expect': 'error',
      'playwright/prefer-web-first-assertions': 'warn',
    },
  },

  {
    files: ['tests/e2e/**/*.spec.ts'],
    rules: {
      'no-console': 'error',
      'no-restricted-imports': [
        'error',
        { name: '@playwright/test', message: "Import test and expect from '@fixtures'." },
      ],
    },
  },
);
