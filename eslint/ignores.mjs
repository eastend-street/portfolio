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
      'next-env.d.ts',
    ],
  },
];
