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
    plugins: { playwright },
    // Type information is needed for no-floating-promises
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      'no-console': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      'playwright/no-identical-title': 'error',
      // Tests stay high-level: this logic belongs to page objects and fixtures
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ForStatement, ForOfStatement, ForInStatement, WhileStatement, DoWhileStatement',
          message: 'No loops in tests: move them to a page object or a fixture.',
        },
        { selector: 'IfStatement', message: 'No if in tests: move it to a page object or a fixture.' },
        { selector: 'NewExpression', message: 'No new in tests: use fixtures from @fixtures.' },
        {
          selector: 'ObjectPattern > Property[key.name="page"]',
          message: 'No page in tests: use the page object fixtures.',
        },
        {
          selector: 'CallExpression[callee.property.name="locator"]',
          message: 'No locators in tests: they live in the <Name>Locators classes.',
        },
      ],
      'no-restricted-imports': [
        'error',
        { name: '@playwright/test', message: "Import test and expect from '@fixtures'." },
      ],
    },
  },
);
