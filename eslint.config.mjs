import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

const noParentImports = {
  group: ['../*'],
  message: 'Use a path alias (@pages/*, @locators/*, ...) across folders.',
};

export default tseslint.config(
  {
    ignores: ['node_modules/', 'playwright-report/', 'test-results/'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      'no-restricted-imports': ['error', { patterns: [noParentImports] }],
    },
  },
  {
    files: ['pages/**/*.ts', 'tests/**/*.ts'],
    ignores: ['pages/assert-helper-page.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@playwright/test',
              importNames: ['expect'],
              message: 'Use AssertHelper (DOM/Page) or Assertions (in-memory values).',
            },
          ],
          patterns: [noParentImports],
        },
      ],
    },
  },
  prettier,
);
