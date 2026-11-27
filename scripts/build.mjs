import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const distDir = join(root, 'dist');

if (existsSync(distDir)) {
  rmSync(distDir, { recursive: true, force: true });
}
mkdirSync(distDir, { recursive: true });

cpSync(join(root, 'index.html'), join(distDir, 'index.html'));
if (existsSync(join(root, 'assets'))) {
  cpSync(join(root, 'assets'), join(distDir, 'assets'), { recursive: true });
}

console.log('FEVER PARFUMS build completed -> dist/');
