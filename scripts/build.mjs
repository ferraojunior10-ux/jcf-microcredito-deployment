import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Build estático da aplicação para publicação na Vercel.
const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
const compiler = join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
execFileSync(existsSync(compiler) ? compiler : 'tsc', ['-p', join(root, 'tsconfig.json')], {
  stdio: 'inherit', shell: process.platform === 'win32',
});
cpSync(join(root, 'index.html'), join(dist, 'index.html'));
cpSync(join(root, 'public'), join(dist, 'public'), { recursive: true });
console.log('Build web pronto para Vercel em dist/');
