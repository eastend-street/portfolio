import eslintComments from '@eslint-community/eslint-plugin-eslint-comments';

/**
 * Anti-escape quality gate: prevents silencing type errors or lint rules
 * with escape hatches such as `@ts-ignore`, `any`, or `eslint-disable`.
 */
export const antiEscapeConfig = [
  {
    plugins: {
      '@eslint-community/eslint-comments': eslintComments,
    },
    rules: {
      // Disallow all TypeScript suppression comments.
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-expect-error': true,
          'ts-ignore': true,
          'ts-nocheck': true,
          'ts-check': true,
        },
      ],
      // Disallow explicit `any` types across the codebase.
      '@typescript-eslint/no-explicit-any': 'error',
      // Disallow silencing ESLint rules inline so fixes address the root cause.
      '@eslint-community/eslint-comments/no-use': ['error', { allow: [] }],
      '@eslint-community/eslint-comments/no-unlimited-disable': 'error',
    },
  },
];
