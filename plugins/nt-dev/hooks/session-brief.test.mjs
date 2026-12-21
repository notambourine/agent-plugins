/* Cover the emitted conventions and every case where the repo gate suppresses them. */
import { deepStrictEqual, match, strictEqual } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const HOOK = join(HERE, 'session-brief.mjs');

/* The temporary directory must remain outside a repo for the gate test. */
const outside = mkdtempSync(join(tmpdir(), 'nt-dev-brief-'));
after(() => rmSync(outside, { recursive: true, force: true }));

function run({ cwd = HERE, env = {}, raw } = {}) {
  const result = spawnSync(process.execPath, [HOOK], {
    input: raw ?? JSON.stringify({ cwd, session_id: 'test', source: 'startup' }),
    encoding: 'utf8',
    env: { ...process.env, NT_DEV_BRIEF: '', ...env },
  });
  strictEqual(result.status, 0, `hook exited ${result.status}: ${result.stderr}`);
  const out = result.stdout.trim();
  return out ? JSON.parse(out) : null;
}

const briefOf = (r) => r?.hookSpecificOutput?.additionalContext;

describe('session-brief', () => {
  it('names only the skills whose conventions it states', () => {
    const named = [...briefOf(run()).matchAll(/\/nt-dev:([\w-]+)/g)].map((m) => m[1]);
    deepStrictEqual(named, ['commit', 'pr', 'issue']);
  });

  it('reports the SessionStart event, not the PreToolUse the siblings emit', () => {
    strictEqual(run().hookSpecificOutput.hookEventName, 'SessionStart');
  });

  /* The commit skill's description omits the convention, so the brief must carry it. */
  it('carries the commit convention and yields to the repo format', () => {
    match(briefOf(run()), /`scope: description`/);
    match(briefOf(run()), /not Conventional Commits/);
    match(briefOf(run()), /unless this repo documents or enforces its own format/);
  });

  it('emits nothing outside a repo', () => {
    strictEqual(run({ cwd: outside }), null);
  });

  it('emits nothing when switched off', () => {
    strictEqual(run({ env: { NT_DEV_BRIEF: 'off' } }), null);
    strictEqual(run({ env: { NT_DEV_BRIEF: 'OFF' } }), null);
  });

  it('falls back to the process cwd when the payload carries no usable one', () => {
    match(briefOf(run({ cwd: '' })), /nt-dev/);
  });

  it('emits nothing on a payload it cannot parse', () => {
    strictEqual(run({ raw: 'not json' }), null);
  });
});
