import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier';

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  prettierConfig,
  {
    rules: {
      '@next/next/no-img-element': 'error',
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'function-declaration',
          unnamedComponents: 'function-expression',
        },
      ],
      '@typescript-eslint/no-restricted-types': [
        'error',
        {
          types: {
            'React.FC': {
              message:
                'Use a function declaration with explicit props instead of React.FC.',
            },
            'React.FunctionComponent': {
              message:
                'Use a function declaration with explicit props instead of React.FunctionComponent.',
            },
            FC: {
              message:
                'Use a function declaration with explicit props instead of FC.',
            },
          },
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              importNames: ['default'],
              message:
                'Default React import is unnecessary with react-jsx; import specific hooks or types instead.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['components/**/*.{ts,tsx}'],
    ignores: ['components/**/*.stories.{ts,tsx}'],
    rules: {
      'import/no-default-export': 'error',
    },
  },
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

export default eslintConfig;
