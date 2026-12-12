import { antiEscapeConfig } from './eslint/anti-escape.mjs';
import { baseConfig } from './eslint/base.mjs';
import { boundariesConfig } from './eslint/boundaries.mjs';
import { ignoresConfig } from './eslint/ignores.mjs';
import { reactNextjsConfig } from './eslint/react-nextjs.mjs';

/**
 * Composed ESLint flat configuration.
 * Each concern lives under `eslint/` so rules and folder boundaries stay modular.
 */
const eslintConfig = [
  ...ignoresConfig,
  ...baseConfig,
  ...antiEscapeConfig,
  ...reactNextjsConfig,
  ...boundariesConfig,
];

export default eslintConfig;
