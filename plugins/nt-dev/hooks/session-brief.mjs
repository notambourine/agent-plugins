#!/usr/bin/env node
/* State the house conventions a session needs before it writes a commit, PR, or issue.
   Emit only in repos, where those skills can act. */
import { brief, pass, rawPayload, repoRoot } from './lib/hook.mjs';

if ((process.env.NT_DEV_BRIEF ?? '').trim().toLowerCase() === 'off') pass();

const payload = rawPayload();
if (!payload) pass();

const cwd = typeof payload.cwd === 'string' && payload.cwd ? payload.cwd : process.cwd();
if (!repoRoot(cwd)) pass();

/* Never list the other skills here: the harness already lists them, and a second list goes
   stale when one is added. */
brief(
  'Write commits, pull requests, and issues with /nt-dev:commit, /nt-dev:pr, and ' +
    '/nt-dev:issue. Commit subjects are `scope: description`, not Conventional Commits, ' +
    'unless this repo documents or enforces its own format. Pull requests and issues use ' +
    'the repo template, default to drafts, and are never published without a request.',
);
