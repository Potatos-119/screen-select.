import assert from 'node:assert/strict';
import test from 'node:test';
import { buildBriefRequest, buildTranslationRequest } from '../extension/lib/brief.js';
import { MEMORY_SIZE, earlierBlock, recentContext, rememberEntry } from '../extension/lib/memory.js';

const MINUTE = 60 * 1000;
const entry = (id, text, more = {}) => ({ id, text, ...more });

test('the newest selection comes first, and an updated one moves up without repeating', () => {
  let memory = rememberEntry([], entry('a', 'Hello traveller'), 0);
  memory = rememberEntry(memory, entry('b', 'Where are you going?'), 1000);
  memory = rememberEntry(memory, entry('a', 'Hello traveller', { translation: 'مرحبا أيها المسافر' }), 2000);
  assert.deepEqual(memory.map((saved) => saved.id), ['a', 'b']);
  assert.equal(memory[0].translation, 'مرحبا أيها المسافر');
});

test('it keeps only the last few, and forgets after half an hour', () => {
  let memory = [];
  for (let i = 0; i < MEMORY_SIZE + 3; i += 1) memory = rememberEntry(memory, entry(String(i), `line ${i}`), i);
  assert.equal(memory.length, MEMORY_SIZE);
  assert.deepEqual(recentContext(memory, 'new', 31 * MINUTE), []);
  assert.equal(recentContext(memory, 'new', 29 * MINUTE).length, MEMORY_SIZE);
});

test('the context is oldest first and leaves out the selection being worked on', () => {
  let memory = rememberEntry([], entry('a', 'first'), 0);
  memory = rememberEntry(memory, entry('b', 'second'), 1);
  memory = rememberEntry(memory, entry('c', 'third'), 2);
  assert.deepEqual(recentContext(memory, ' third ', 3).map((saved) => saved.text), ['first', 'second']);
});

test('empty selections are not remembered', () => {
  assert.deepEqual(rememberEntry([], entry('a', '  '), 0), []);
});

test('the earlier block carries translations and answers, and cuts long text', () => {
  const block = earlierBlock([
    { text: 'x'.repeat(1000), translation: 'ترجمة', turns: [{ question: 'Who?', answer: 'The guard.' }] },
  ]);
  assert.match(block, /^<earlier>/);
  assert.match(block, /Translated: ترجمة/);
  assert.match(block, /Asked: Who\?\nAnswered: The guard\./);
  assert.ok(block.length < 600);
  assert.equal(earlierBlock([]), '');
});

const systemPrompt = (options) =>
  JSON.parse(buildTranslationRequest({ apiKey: 'k', model: 'nvidia', text: 'Yes.', target: 'ar', ...options }).init.body)
    .messages[0].content;

test('Translate gets the earlier lines of the conversation', () => {
  const prompt = systemPrompt({ earlier: [{ text: 'Will you help me?', translation: 'هل ستساعدني؟' }] });
  assert.match(prompt, /Will you help me\?/);
  assert.match(prompt, /In Arabic: هل ستساعدني؟/);
  assert.match(prompt, /Don't translate it again/);
});

test('Translate joins broken lines but keeps tables line by line, without earlier lines', () => {
  assert.match(systemPrompt({}), /broken across lines/);
  const table = systemPrompt({ table: true, earlier: [{ text: 'before' }] });
  assert.doesNotMatch(table, /broken across lines/);
  assert.doesNotMatch(table, /before/);
});

test('Brief sees the earlier selections before the new one', () => {
  const body = JSON.parse(
    buildBriefRequest({
      apiKey: 'k',
      model: 'nvidia',
      text: 'I will.',
      imageDataUrl: 'data:image/png;base64,AA==',
      earlier: [{ text: 'Will you help me?' }],
    }).init.body,
  );
  const first = body.messages[1].content[0].text;
  assert.ok(first.indexOf('Will you help me?') < first.indexOf('<selection>'));
});
