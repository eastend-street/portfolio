/**
 * Build outputs, generated files, and third-party directories excluded from ESLint.
 */
export const ignoresConfig = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'storybook-static/**',
      'playwright-report/**',
      'test-results/**',
      '.archgate/**',
      'next-env.d.ts',
    ],
  },
];
