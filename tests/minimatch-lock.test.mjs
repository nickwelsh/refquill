import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

await test('uses a patched release for every minimatch lockfile entry', () => {
    const lockfile = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    const prefix = '  minimatch@';
    const versions = lockfile
        .split('\n')
        .filter((line) => line.startsWith(prefix) && line.endsWith(':'))
        .map((line) => line.slice(prefix.length, -1).split('.').map(Number));
    assert.ok(versions.length > 0);
    assert.ok(versions.every(([major = 0, minor = 0, patch = 0]) =>
        major > 11 || (major === 11 && (minor > 0 || patch >= 12)),
    ));
});
