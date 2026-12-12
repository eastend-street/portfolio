import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const COMMENT_MARKER = '<!-- impact-graph-comment -->';

/**
 * Parse CLI arguments for impact analysis.
 */
function parseArgs(argv) {
  const options = {
    base: 'origin/main',
    head: 'HEAD',
    merge: null,
    files: null,
    format: 'markdown',
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--base' && argv[i + 1]) {
      options.base = argv[++i];
    } else if (arg === '--head' && argv[i + 1]) {
      options.head = argv[++i];
    } else if (arg === '--merge' && argv[i + 1]) {
      options.merge = argv[++i];
    } else if (arg === '--files' && argv[i + 1]) {
      options.files = argv[++i]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === '--json') {
      options.format = 'json';
    } else if (arg === '--markdown') {
      options.format = 'markdown';
    }
  }

  return options;
}

/**
 * Resolve changed files from git diff or explicit --files list.
 */
function getChangedFiles(repoRoot, options) {
  if (options.files) {
    return options.files;
  }

  const diffArgs = options.merge
    ? ['diff', '--name-only', `${options.merge}^1`, `${options.merge}^2`]
    : ['diff', '--name-only', `${options.base}...${options.head}`];

  const output = execFileSync('git', diffArgs, {
    cwd: repoRoot,
    encoding: 'utf8',
  });

  return output
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Classify a file path into a logical UI/code domain.
 */
function getDomain(file) {
  if (file.endsWith('.test.ts') || file.endsWith('.test.tsx')) return 'test';
  if (file.endsWith('.stories.ts') || file.endsWith('.stories.tsx'))
    return 'storybook';
  if (file.startsWith('e2e/')) return 'e2e';

  const parts = file.split('/');
  if (parts[0] === 'components' && parts[1] === 'shared' && parts[2]) {
    return `components/shared/${parts[2]}`;
  }
  if (parts[0] === 'components' && parts[1]) {
    return `components/${parts[1]}`;
  }
  if (parts[0] === 'pages') return 'pages';
  if (parts[0] === 'constants') return 'constants';
  if (parts[0] === 'styles') return 'styles';
  return parts[0];
}

/**
 * Build forward and reverse module dependency graphs using TypeScript's resolver.
 */
function buildDependencyGraph(repoRoot) {
  const configPath = ts.findConfigFile(
    repoRoot,
    ts.sys.fileExists,
    'tsconfig.json',
  );
  if (!configPath) {
    throw new Error('Could not find tsconfig.json');
  }

  const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsedConfig = ts.parseJsonConfigFileContent(
    configFile.config,
    ts.sys,
    repoRoot,
  );
  const host = ts.createCompilerHost(parsedConfig.options);

  const trackedFiles = execFileSync('git', ['ls-files', '*.ts', '*.tsx'], {
    cwd: repoRoot,
    encoding: 'utf8',
  })
    .split('\n')
    .map((line) => line.trim())
    .filter((file) => file && fs.existsSync(path.join(repoRoot, file)));

  const reverse = new Map();
  for (const file of trackedFiles) {
    reverse.set(file, new Set());
  }

  for (const file of trackedFiles) {
    const absFile = path.join(repoRoot, file);
    const content = fs.readFileSync(absFile, 'utf8');
    const pre = ts.preProcessFile(content, true, true);

    for (const imp of pre.importedFiles) {
      const resolved = ts.resolveModuleName(
        imp.fileName,
        absFile,
        parsedConfig.options,
        host,
      );
      const resolvedFileName = resolved.resolvedModule?.resolvedFileName;
      if (!resolvedFileName) continue;

      const rel = path.relative(repoRoot, resolvedFileName).replace(/\\/g, '/');
      if (rel.startsWith('node_modules/') || !reverse.has(rel)) continue;

      reverse.get(rel).add(file);
    }
  }

  return reverse;
}

/**
 * Traverse reverse dependencies via BFS from changed files.
 */
function analyzeImpact(changedFiles, reverse) {
  const dist = new Map();
  const queue = [];

  for (const file of changedFiles) {
    if (reverse.has(file)) {
      dist.set(file, { hop: 0, via: null });
      queue.push(file);
    }
  }

  const edges = [];

  while (queue.length > 0) {
    const curr = queue.shift();
    const currHop = dist.get(curr).hop;
    const dependents = Array.from(reverse.get(curr) || []).sort();

    for (const dep of dependents) {
      edges.push({ from: curr, to: dep, hop: currHop + 1 });
      if (!dist.has(dep)) {
        dist.set(dep, { hop: currHop + 1, via: curr });
        queue.push(dep);
      }
    }
  }

  const changedDomains = new Set(changedFiles.map(getDomain));
  const reached = Array.from(dist.entries())
    .map(([file, info]) => ({
      file,
      hop: info.hop,
      via: info.via,
      domain: getDomain(file),
    }))
    .sort((a, b) => a.hop - b.hop || a.file.localeCompare(b.file));

  const nonCodeDomains = new Set(['test', 'storybook', 'e2e']);
  const distantNodes = reached.filter(
    (r) => r.hop >= 3 && !nonCodeDomains.has(r.domain),
  );
  const crossDomainNodes = reached.filter(
    (r) =>
      r.hop >= 1 &&
      !nonCodeDomains.has(r.domain) &&
      r.domain !== 'pages' &&
      !changedDomains.has(r.domain),
  );

  return {
    changedFiles,
    changedDomains: Array.from(changedDomains),
    reached,
    edges,
    maxHop: reached.reduce((max, r) => Math.max(max, r.hop), 0),
    distantNodes,
    crossDomainNodes,
  };
}

/**
 * Render a Mermaid flowchart of the impacted dependency subgraph.
 */
function renderMermaid(analysis) {
  if (analysis.reached.length === 0) {
    return null;
  }

  const changedDomains = new Set(analysis.changedDomains);
  const nodeId = (file) => `n_${file.replace(/[^a-zA-Z0-9]/g, '_')}`;

  const lines = [
    '```mermaid',
    'flowchart LR',
    '  classDef changed fill:#fff4e5,stroke:#d97706,stroke-width:2px,color:#111;',
    '  classDef near fill:#eff6ff,stroke:#2563eb,stroke-width:1.5px,color:#111;',
    '  classDef distant fill:#fef2f2,stroke:#dc2626,stroke-width:2px,color:#111;',
    '  classDef verify fill:#f3f4f6,stroke:#6b7280,stroke-dasharray: 4 2,color:#374151;',
  ];

  for (const node of analysis.reached) {
    const id = nodeId(node.file);
    const badge = node.hop === 0 ? 'changed' : `hop ${node.hop}`;
    lines.push(`  ${id}["${node.file}<br/>(${badge})"]`);

    if (node.hop === 0) {
      lines.push(`  class ${id} changed;`);
    } else if (['test', 'storybook', 'e2e'].includes(node.domain)) {
      lines.push(`  class ${id} verify;`);
    } else if (
      node.hop >= 3 ||
      (node.domain !== 'pages' && !changedDomains.has(node.domain))
    ) {
      lines.push(`  class ${id} distant;`);
    } else {
      lines.push(`  class ${id} near;`);
    }
  }

  for (const edge of analysis.edges) {
    lines.push(`  ${nodeId(edge.from)} --> ${nodeId(edge.to)}`);
  }

  lines.push('```');
  return lines.join('\n');
}

/**
 * Format a bilingual (English / 日本語) Markdown report for PR comments.
 */
function renderMarkdown(analysis) {
  const mermaid = renderMermaid(analysis);
  const hasAlert =
    analysis.distantNodes.length > 0 || analysis.crossDomainNodes.length > 0;
  const statusEn = hasAlert
    ? '⚠️ Distant / Cross-domain impact detected'
    : '✅ Local impact only';
  const statusJa = hasAlert
    ? '⚠️ 遠隔影響 / ドメイン跨ぎを検知'
    : '✅ 局所的な影響のみ';

  const distantListEn =
    analysis.distantNodes.length > 0
      ? analysis.distantNodes
          .map((n) => `\`${n.file}\` (\`hop ${n.hop}\`)`)
          .join(', ')
      : 'None';
  const distantListJa =
    analysis.distantNodes.length > 0
      ? analysis.distantNodes
          .map((n) => `\`${n.file}\`（\`hop ${n.hop}\`）`)
          .join('、')
      : 'なし';

  const crossListEn =
    analysis.crossDomainNodes.length > 0
      ? analysis.crossDomainNodes
          .map((n) => `\`${n.file}\` (\`hop ${n.hop}\`, \`${n.domain}\`)`)
          .join(', ')
      : 'None';
  const crossListJa =
    analysis.crossDomainNodes.length > 0
      ? analysis.crossDomainNodes
          .map((n) => `\`${n.file}\`（\`hop ${n.hop}\`・\`${n.domain}\`）`)
          .join('、')
      : 'なし';

  const graphSection = mermaid
    ? mermaid
    : '_No TypeScript/TSX modules were modified in this diff._';
  const graphSectionJa = mermaid
    ? mermaid
    : '_この差分では TypeScript / TSX モジュールは変更されていません。_';

  return [
    COMMENT_MARKER,
    '## Dependency Impact Graph & Distant Impact Detection / 依存関係グラフと遠隔影響検知',
    '',
    '### English',
    `- **Status:** ${statusEn}`,
    `- **Reached Modules:** ${analysis.reached.length} files (max distance: \`${analysis.maxHop}\` hops)`,
    `- **Distant Impact (\`>= 3\` hops):** ${distantListEn}`,
    `- **Cross-Domain Impact:** ${crossListEn}`,
    '',
    graphSection,
    '',
    '---',
    '',
    '### 日本語',
    `- **ステータス:** ${statusJa}`,
    `- **到達モジュール数:** ${analysis.reached.length} ファイル（最大距離: \`${analysis.maxHop}\` ホップ）`,
    `- **遠隔影響（3ホップ以上）:** ${distantListJa}`,
    `- **ドメイン跨ぎ影響:** ${crossListJa}`,
    '',
    graphSectionJa,
  ].join('\n');
}

const repoRoot = process.cwd();
const options = parseArgs(process.argv.slice(2));
const changedFiles = getChangedFiles(repoRoot, options);
const reverse = buildDependencyGraph(repoRoot);
const analysis = analyzeImpact(changedFiles, reverse);

if (options.format === 'json') {
  console.log(
    JSON.stringify({ ...analysis, mermaid: renderMermaid(analysis) }, null, 2),
  );
} else {
  console.log(renderMarkdown(analysis));
}
