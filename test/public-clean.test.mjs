// fails when a published SKILL.md names a person or a private path, so the
// public tree does not drift back into one person's setup.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const PRIVATE = /\bMike\b|thatmike1\/git|ccChat-general/;

test('no SKILL.md names a person or a private path', () => {
  const files = execFileSync('git', ['ls-files', '*SKILL.md'], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
  const hits = files
    .filter((file) => PRIVATE.test(readFileSync(file, 'utf8')));
  assert.deepEqual(hits, []);
});
