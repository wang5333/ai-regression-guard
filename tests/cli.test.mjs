import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const bin = path.join(projectRoot, 'bin', 'ai-regression-guard.js');

test('ai-regression-guard generates bilingual output', async () => {
  const work = await mkdtemp(path.join(tmpdir(), 'ai-regression-guard-'));
  await writeFile(path.join(work, 'package.json'), JSON.stringify({ scripts: { test: 'node --test' } }));
  const args = [work];
  const expected = path.join(work, 'REGRESSION.md');
  const result = execFileSync(process.execPath, [bin, ...args], { cwd: work, encoding: 'utf8' });
  assert.match(result, /complete|已完成/);
  const text = await readFile(expected, 'utf8');
  assert.match(text, /[A-Za-z]/);
  assert.match(text, /[\u4e00-\u9fff]/);
});
