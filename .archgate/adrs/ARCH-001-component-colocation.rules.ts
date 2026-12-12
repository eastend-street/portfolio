/// <reference path="../rules.d.ts" />

export default {
  rules: {
    'component-colocation': {
      description:
        'Each component folder must use PascalCase and contain index.ts and <FolderName>.tsx',
      async check(ctx) {
        const files = await ctx.glob('components/**/*.{ts,tsx}');
        const componentDirs = new Set<string>();

        for (const file of files) {
          const parts = file.split('/');
          if (parts[1] === 'shared' && parts.length >= 4) {
            componentDirs.add(`components/shared/${parts[2]}`);
          } else if (parts[1] !== 'shared' && parts.length >= 3) {
            componentDirs.add(`components/${parts[1]}`);
          }
        }

        const fileSet = new Set(files);

        for (const dir of componentDirs) {
          const dirName = dir.split('/').at(-1) ?? '';

          if (!ctx.checkCase(dirName, 'PascalCase')) {
            ctx.report.violation({
              message: `Component directory "${dir}" must use PascalCase.`,
              file: dir,
            });
          }

          if (!fileSet.has(`${dir}/index.ts`)) {
            ctx.report.violation({
              message: `Component directory "${dir}" is missing an index.ts barrel file.`,
              file: dir,
            });
          }

          if (!fileSet.has(`${dir}/${dirName}.tsx`)) {
            ctx.report.violation({
              message: `Component directory "${dir}" is missing "${dirName}.tsx".`,
              file: dir,
            });
          }
        }
      },
    },
  },
} satisfies RuleSet;
