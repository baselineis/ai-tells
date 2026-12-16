import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check, data } from './index.js';

const SAMPLE =
  "In today's fast-paced digital landscape, content is more crucial than ever. " +
  "It's not just about writing — it's about building a robust, seamless experience. " +
  "Let's delve into how you can leverage your voice to unlock growth. The result? " +
  'A vibrant tapestry of ideas. No fluff. No jargon. Just results. ' +
  "In conclusion, it's worth noting that the journey is only beginning.";

test('finds the tells in the sample', () => {
  const labels = check(SAMPLE).map((h) => h.label);
  for (const want of [
    "in today's", 'fast-paced', 'landscape', 'crucial', 'robust', 'seamless',
    'delve', 'leverage', 'unlock', 'vibrant', 'tapestry', 'in conclusion',
    "it's worth noting that", 'journey', 'The question that answers itself',
    '“No X. No Y. Just Z.”', '“It\'s not X, it\'s Y”',
  ]) {
    assert.ok(labels.includes(want), `missing ${want}`);
  }
});

test('stems match any ending, and only on word boundaries', () => {
  assert.deepEqual(check('She delved; they were delving.').map((h) => h.match), ['delved', 'delving']);
  assert.equal(check('The bedrealm was cosy.').length, 0);
});

test('curly apostrophes match', () => {
  assert.equal(check('It’s worth noting that it works.')[0].label, "it's worth noting that");
});

test('a phrase wins over a word inside it', () => {
  const hits = check('In the realm of tax law.');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].label, 'in the realm of');
});

test('clean text has no hits', () => {
  assert.equal(check('The team ships faster now.').length, 0);
});

test('every entry has text to find and a plainer choice', () => {
  for (const c of data.categories) {
    for (const e of c.entries) {
      assert.ok(e.find && e.label && e.instead, JSON.stringify(e));
    }
  }
});

test('stems cover the -ing forms', () => {
  assert.equal(check('This underscoring is fine.')[0].label, 'underscore');
});

test('new tells: puffery, chat leftovers and not-only', () => {
  const labels = (t) => check(t).map((h) => h.label);
  assert.deepEqual(labels('The museum serves as a focal point, nestled in the heart of town.'),
    ['serves as', 'focal point', 'nestled', 'in the heart of']);
  assert.deepEqual(labels('Great question! You’re absolutely right. Let me know if it helps.'),
    ['great question', "you're absolutely right", 'let me know if']);
  assert.deepEqual(labels("It's not only faster but also cheaper."), ['“Not only X, but also Y”']);
  assert.deepEqual(labels('She was emphasising it, enhancing it, bolstering it.'),
    ['emphasise', 'enhance', 'bolster']);
});
