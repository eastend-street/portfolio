/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
const config = {
  packageManager: 'npm',
  testRunner: 'vitest',
  coverageAnalysis: 'perTest',
  mutate: [
    'components/**/*.tsx',
    '!components/**/*.test.tsx',
    '!components/**/*.stories.tsx',
  ],
  reporters: ['clear-text', 'progress'],
  thresholds: {
    high: 80,
    low: 50,
    break: null,
  },
};

export default config;
