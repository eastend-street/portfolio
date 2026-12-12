/// <reference path="../rules.d.ts" />

const REQUIRED_SCRIPTS = [
  'format:check',
  'lint',
  'typecheck',
  'check:unused',
  'check:arch',
  'check',
  'test',
  'test:e2e',
  'test:mutation',
  'check:lhci',
] as const;

export default {
  rules: {
    'required-quality-gate-scripts': {
      description:
        'package.json must expose all deterministic quality gate scripts',
      async check(ctx) {
        const pkg = await ctx.readJSON('package.json');
        const scripts = pkg.scripts ?? {};

        for (const scriptName of REQUIRED_SCRIPTS) {
          if (!scripts[scriptName]) {
            ctx.report.violation({
              message: `package.json is missing required quality gate script "${scriptName}".`,
              file: 'package.json',
            });
          }
        }
      },
    },
  },
} satisfies RuleSet;
