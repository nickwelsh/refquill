import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('the lockfile keeps minimatch and its nonrecursive matcher patched', () => {
  const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
  const minimatch = [...lock.matchAll(/^  minimatch@(\d+)\.(\d+)\.(\d+):/gmu)];
  const matcher = [...lock.matchAll(/^  '@isaacs\/nonrecursive-glob-match@(\d+)\.(\d+)\.(\d+)':/gmu)];
  assert.ok(minimatch.length > 0);
  assert.ok(matcher.length > 0);
  for (const [entry, major, minor, patch] of minimatch) {
    assert.ok(Number(major) > 11 || (Number(major) === 11 && (Number(minor) > 0 || Number(patch) >= 31)), entry);
  }
  for (const [entry, major, minor, patch] of matcher) {
    assert.ok(Number(major) > 1 || (Number(major) === 1 && (Number(minor) > 1 || (Number(minor) === 1 && Number(patch) >= 11))), entry);
  }
});
