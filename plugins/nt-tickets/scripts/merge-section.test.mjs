import assert from 'node:assert/strict';
import { test } from 'node:test';
import { markers, merge } from './merge-section.mjs';

const [start, end] = markers('m1');

test('a new issue body is the marked block', () => {
  assert.equal(merge('', 'ticket\n', 'm1'), `${start}\nticket\n${end}`);
});

test('a second meeting is appended and human text stays', () => {
  const merged = merge('Written by a person.', 'ticket', 'm1');
  assert.equal(merged, `Written by a person.\n\n---\n\n${start}\nticket\n${end}`);
});

test('a rerun replaces only its own section', () => {
  const [s2, e2] = markers('m2');
  const body = `Intro.\n\n${start}\nold $1 text\n${end}\n\n---\n\n${s2}\nother\n${e2}\n\nFooter.`;
  const merged = merge(body, 'new $& text', 'm1');
  assert.equal(merged, `Intro.\n\n${start}\nnew $& text\n${end}\n\n---\n\n${s2}\nother\n${e2}\n\nFooter.`);
  assert.equal(merge(merged, 'new $& text', 'm1'), merged);
});
