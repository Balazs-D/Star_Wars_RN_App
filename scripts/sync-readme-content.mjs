import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const projectRoot = resolve(process.cwd());
const readmePath = resolve(projectRoot, "README.md");
const outputPath = resolve(
  projectRoot,
  "core/presentation/content/readmeContent.ts",
);

const readme = readFileSync(readmePath, "utf8").replace(/\r\n/g, "\n");

const escaped = readme.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");

const generated = `// This file is auto-generated from README.md.
// Run: npm run sync:instructions

export const readmeContent = \`${escaped}\`;
`;

writeFileSync(outputPath, generated, "utf8");
