#!/usr/bin/env node
/* Inserts or replaces one meeting's marked section in an issue body and prints the result.

   Usage: merge-section.mjs <body_file | -> <section_file> <key>

   Everything outside the markers is text a person wrote, and it comes back unchanged.
*/
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function mergeSection(existing, section, key) {
  const start = `<!-- ${key}:start -->`;
  const end = `<!-- ${key}:end -->`;
  const block = `${start}\n${section.trim()}\n${end}`;
  const body = existing.trimEnd();
  const from = body.indexOf(start);
  const to = from === -1 ? -1 : body.indexOf(end, from);
  if (to !== -1) return body.slice(0, from) + block + body.slice(to + end.length);
  return body ? `${body}\n\n---\n\n${block}` : block;
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [bodyPath, sectionPath, key] = process.argv.slice(2);
  if (!key) {
    console.error('usage: merge-section.mjs <body_file | -> <section_file> <key>');
    process.exit(2);
  }
  const existing = bodyPath === '-' ? '' : readFileSync(bodyPath, 'utf8');
  console.log(mergeSection(existing, readFileSync(sectionPath, 'utf8'), key));
}
