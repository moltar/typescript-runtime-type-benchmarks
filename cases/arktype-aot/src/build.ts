import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';

const root = join(process.cwd(), 'cases', 'arktype-aot');
const outFile = join(root, 'build', 'index.js');

async function loadPrecompile() {
  try {
    return (await import('@ark/aot/unplugin')).precompile;
  } catch (error) {
    // `oxc-parser` (used by `@ark/aot`) ships optional native bindings with
    // `engines.node: "^20.19.0 || >=22.12.0"`, so `npm ci` skips them on Node
    // 21.x. Fall back to the checked-in standalone bundle there, while still
    // rebuilding from source on every supported runtime.
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes('Cannot find native binding') && existsSync(outFile)) {
      console.warn(
        `Skipping @ark/aot rebuild on Node ${process.versions.node} (using checked-in build/index.js): ${message}`,
      );
      return undefined;
    }
    throw error;
  }
}

async function main() {
  const precompile = await loadPrecompile();
  if (!precompile) return;

  await build({
    absWorkingDir: root,
    entryPoints: [join(root, 'src', 'index.ts')],
    outfile: outFile,
    bundle: true,
    minify: true,
    format: 'cjs',
    platform: 'node',
    target: 'es2021',
    conditions: ['production'],
    logLevel: 'warning',
    plugins: [precompile.esbuild({ cwd: root })],
  });
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
