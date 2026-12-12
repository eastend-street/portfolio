/**
 * React 19 & Next.js conventions:
 * - Use function declarations for components (no React.FC / arrow components).
 * - Omit default `React` imports under `jsx: "react-jsx"`.
 * - Enforce `next/image` instead of raw `<img>` elements.
 */
export const reactNextjsConfig = [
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
];
