const RESTRICTED_REACT_PATHS = [
  {
    name: 'react',
    importNames: ['default'],
    message:
      'Default React import is unnecessary with react-jsx; import specific hooks or types instead.',
  },
];

/**
 * Helper to create a scoped import-restriction config for a specific directory.
 *
 * @param {string[]} files - Glob patterns for target files.
 * @param {Array<{group: string[], message: string}>} patterns - Restricted import patterns.
 * @param {string[]} [ignores] - Optional glob patterns to exclude.
 */
function createImportBoundary(files, patterns, ignores = []) {
  return {
    files,
    ...(ignores.length > 0 ? { ignores } : {}),
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: RESTRICTED_REACT_PATHS,
          patterns,
        },
      ],
    },
  };
}

/**
 * Folder-level architectural boundaries:
 * 1. `components/` must use named exports (except Storybook CSF meta in `*.stories.*`).
 * 2. Cross-module imports into `components/` must go through each folder's `index.ts` barrel.
 * 3. `components/shared/` must not depend on `pages/` or top-level section components.
 * 4. `constants/` must remain pure static data with no React, Next.js, or UI imports.
 */
export const boundariesConfig = [
  // 1. Enforce named exports in components/ (Storybook stories require default export meta).
  {
    files: ['components/**/*.{ts,tsx}'],
    ignores: ['components/**/*.stories.{ts,tsx}'],
    rules: {
      'import/no-default-export': 'error',
    },
  },

  // 2. Enforce barrel imports across component boundaries.
  createImportBoundary(
    ['pages/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}'],
    [
      {
        group: ['components/*/*', '!components/shared/*'],
        message:
          'Import from the component barrel (e.g. `components/Header`) instead of internal files.',
      },
      {
        group: ['components/shared/*/*'],
        message:
          'Import from the shared component barrel (e.g. `components/shared/Button`) instead of internal files.',
      },
    ],
    ['components/**/index.ts'],
  ),

  // 3. Prevent shared UI components from importing top-level sections or pages.
  createImportBoundary(
    ['components/shared/**/*.{ts,tsx}'],
    [
      {
        group: [
          'pages/*',
          'components/Header*',
          'components/Hero*',
          'components/About*',
          'components/Footer*',
          'components/Layout*',
        ],
        message:
          'Shared components must not depend on pages or top-level layout/section components.',
      },
    ],
  ),

  // 4. Keep constants/ pure static data with no framework or UI dependencies.
  createImportBoundary(
    ['constants/**/*.{ts,tsx}'],
    [
      {
        group: [
          'react',
          'react-*',
          'next',
          'next/*',
          'components/*',
          'pages/*',
          'styles/*',
        ],
        message:
          'Files in `constants/` must remain pure static data without React, Next.js, or UI imports.',
      },
    ],
  ),
];
