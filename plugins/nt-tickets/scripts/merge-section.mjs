#!/usr/bin/env node
/* Insert or replace one meeting's marked section in an issue body. Prints the merged body.

   Usage: merge-section.mjs <existing_body_file | -> <section_file> <meeting_id>
   Pass `-` for a new issue. Text outside the markers is never changed. */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const markers = (id) => [`<!-- nt-tickets:${id}:start -->`, `<!-- nt-tickets:${id}:end -->`];

export function merge(existing, section, id) {
  const [start, end] = markers(id);
  const block = `${start}\n${section.trim()}\n${end}`;
  const body = existing.trimEnd();
  const from = body.indexOf(start);
  const to = body.indexOf(end, from);
  if (from !== -1 && to !== -1) return body.slice(0, from) + block + body.slice(to + end.length);
  return body ? `${body}\n\n---\n\n${block}` : block;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [existingPath, sectionPath, id] = process.argv.slice(2);
  if (!existingPath || !sectionPath || !id) {
    console.error('usage: merge-section.mjs <existing_body_file | -> <section_file> <meeting_id>');
    process.exit(2);
  }
  const existing = existingPath === '-' ? '' : readFileSync(existingPath, 'utf8');
  console.log(merge(existing, readFileSync(sectionPath, 'utf8'), id));
}
