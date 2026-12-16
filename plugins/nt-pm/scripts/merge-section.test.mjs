/* Run: npm test */
import { strictEqual } from 'node:assert/strict';
import { describe, it } from 'node:test';
import { mergeSection } from './merge-section.mjs';

const KEY = 'nt:granola:abc:tickets';
const block = (text) => `<!-- ${KEY}:start -->\n${text}\n<!-- ${KEY}:end -->`;

describe('mergeSection', () => {
  it('returns only the block for a new issue', () => {
    strictEqual(mergeSection('', 'Goal\n', KEY), block('Goal'));
  });

  it('appends under text a person wrote', () => {
    strictEqual(mergeSection('Hand-written.\n', 'Goal', KEY), `Hand-written.\n\n---\n\n${block('Goal')}`);
  });

  it('replaces its own section and keeps the text around it', () => {
    const body = `Above.\n\n${block('Old $1 text')}\n\nBelow.`;
    strictEqual(mergeSection(body, 'New $& text', KEY), `Above.\n\n${block('New $& text')}\n\nBelow.`);
  });

  it('leaves another meeting\'s section alone', () => {
    const other = '<!-- nt:granola:xyz:tickets:start -->\nTheirs\n<!-- nt:granola:xyz:tickets:end -->';
    strictEqual(mergeSection(other, 'Mine', KEY), `${other}\n\n---\n\n${block('Mine')}`);
  });
});
