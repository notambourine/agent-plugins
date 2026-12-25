#!/usr/bin/env node
/* Refuses an edit to this repo's generated mirror, plugins/nt-brand/skills/system/.

   It is a byte copy of the published brand-kit, and hand-editing it does not fail at the
   edit -- it fails later, in CI, after the rest of a sweep has already landed on top of it.

   KEY-DECISION 2026-08-30: Write/Edit only, never Bash. The sanctioned writer
   (`npm run brand:sync`) reaches this path through a shell, and fencing Bash would block
   the very command this hook tells you to run. The editing tools
   are the surface that has no legitimate reason to touch a mirror.

   KEY-DECISION 2026-08-30: repo-local rather than a plugin hook. This path exists in this
   repo and nowhere else, so shipping the rule inside nt-dev would carry it to every repo
   that installs the plugin and mean nothing in any of them.

   Config, via `env` in .claude/settings.local.json or the user's:
     NT_MIRROR_FENCE=off   do nothing
*/
import { readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

if ((process.env.NT_MIRROR_FENCE ?? '').trim().toLowerCase() === 'off') pass();

/* The hook's own location is the repo, so nothing here depends on cwd or on the harness
   naming a project directory. */
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const FENCED = [
  ['plugins/nt-brand/skills/system/', `\`plugins/nt-brand/skills/system/\` is a byte mirror of the published \`@notambourine/brand-kit\`.

A plugin install runs no npm, so these committed bytes are the runtime. \`npm run brand\`
compares them against the pinned tarball and fails on any drift. Fix it upstream in
\`notambourine/brand-kit\`, release, exact-pin, then \`npm run brand:sync\`.`],
];

const payload = rawPayload();
if (!payload) pass();

const input = payload.tool_input ?? {};
const target = [input.file_path, input.notebook_path, input.path].find((p) => typeof p === 'string' && p);
if (!target) pass();

const rel = repoPath(target);
if (!rel) pass();

for (const [prefix, reason] of FENCED) {
  if (rel === prefix || rel.startsWith(prefix)) deny(reason);
}
pass();

/* The target as a forward-slash path under ROOT, or null when it is somewhere else. */
function repoPath(raw) {
  let path = raw;
  if (path.startsWith('~/')) path = join(process.env.HOME ?? process.env.USERPROFILE ?? '', path.slice(2));
  if (!isAbsolute(path)) path = resolve(payload.cwd || ROOT, path);
  const rel = relative(ROOT, path);
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) return null;
  return rel.split(sep).join('/');
}

/* --- the harness ---------------------------------------------------------- */

/* Node rather than bash, and self-contained rather than importing nt-dev's lib: see
   .claude/rules/portable-shell.md for the first, and a repo hook that breaks when a plugin
   is extracted for the second. */

function pass() {
  process.exit(0);
}

function deny(reason) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: `[mirror-fence] ${reason}`,
    },
    systemMessage: '\u{1F534} [mirror-fence] refused a hand-edit to a generated mirror',
  }));
  process.exit(0);
}

/* fd 0, not '/dev/stdin': the device node does not exist on Windows. A non-blocking pipe
   answers EAGAIN before the writer has filled it, which is not end-of-input, so that one
   errno retries and every other error gives up. */
function readStdin() {
  if (process.stdin.isTTY) return '';
  for (let attempt = 0; attempt < 200; attempt += 1) {
    try {
      return readFileSync(0, 'utf8');
    } catch (err) {
      if (err.code !== 'EAGAIN') return '';
      /* No synchronous sleep in node, and the read has to stay synchronous: an async one
         would let the script fall off the end and exit before the payload arrived. */
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10);
    }
  }
  return '';
}

function rawPayload() {
  try {
    return JSON.parse(readStdin());
  } catch {
    return null;
  }
}
