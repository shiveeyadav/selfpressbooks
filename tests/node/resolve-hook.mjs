// Lets plain Node (22+) run the TypeScript tests without tsx: adds .ts extensions, the @/ alias and the test shims.
import { register } from 'node:module';
register('data:text/javascript,' + encodeURIComponent(`
import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url'; import path from 'node:path';
const ROOT = ${JSON.stringify(process.cwd())};
export async function resolve(spec, ctx, next) {
  const SH = { 'better-sqlite3': 'tests/shims/better-sqlite3.ts', 'server-only': 'tests/shims/empty.ts', 'next/headers': 'tests/shims/next-headers.ts', 'next/navigation': 'tests/shims/next-navigation.ts', 'bcryptjs': 'tests/shims/bcryptjs.ts' };
  let s = spec; if (SH[s]) s = pathToFileURL(path.join(ROOT, SH[s])).href; if (s.startsWith('@/')) s = pathToFileURL(path.join(ROOT, s.slice(2))).href;
  if (s.startsWith('.') || s.startsWith('file:')) { const base = s.startsWith('file:') ? fileURLToPath(s) : path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), s);
    for (const c of [base, base + '.ts', base + '.tsx', base + '/index.ts', base + '.js']) if (fs.existsSync(c) && fs.statSync(c).isFile()) return next(pathToFileURL(c).href, ctx); }
  return next(s, ctx); }`));
