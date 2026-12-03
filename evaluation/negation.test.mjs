import assert from 'node:assert/strict';
import test from 'node:test';
import { suggest } from '../router.mjs';

test('explicitly denied symptoms do not trigger routing', () => {
  for (const report of [
    'No syntax error or linker failure.',
    'The issue is not a syntax error, compiler failure, or build failure.',
    'No permission denied, no missing dependency, and no installation problem.',
  ]) assert.equal(suggest(report), null, report);
});

test('a positive symptom after a contrast still routes', () => {
  assert.equal(suggest('No error appears, but the app freezes after clicking save.').queue, 'runtime');
  assert.equal(suggest('No compiler error. The app crashes when opening a screen.').queue, 'runtime');
});

test('command not found still describes an actionable failure', () => {
  assert.equal(suggest('The terminal says the command was not found after install.').queue, 'setup');
});

test('denied failure clauses cannot route on context words alone', () => {
  for (const report of [
    'The app does not crash when I click save.',
    'The app never crashes after launch.',
    "The app doesn't freeze after clicking save.",
    'The compiler does not report a syntax error.',
    'The terminal command is not missing after install.',
  ]) assert.equal(suggest(report), null, report);
});

test('a separate positive symptom survives a denied failure clause', () => {
  assert.equal(suggest('The app never crashes after launch. The README link is broken.').queue, 'documentation');
  assert.equal(suggest('The compiler does not report a syntax error, but the app freezes after clicking save.').queue, 'runtime');
  assert.equal(suggest('The app does not save and the save button returns an exception after launch.').queue, 'runtime');
  assert.equal(suggest('The app never launches because compilation fails in the bundler.').queue, 'build');
});

test('an independent symptom after and survives a denied symptom', () => {
  for (const report of [
    'The app never crashes after launch and the README link is broken.',
    'The app never crashes after launch, and the README link is broken.',
  ]) assert.equal(suggest(report)?.queue, 'documentation', report);
  assert.equal(suggest('The app never crashes or freezes after launch.'), null);
  assert.equal(suggest('The app never crashes and the build never fails.'), null);
});

test('a conversational no followed by a comma keeps the reported symptom', () => {
  assert.equal(suggest('No, the app crashes after launch.')?.queue, 'runtime');
  assert.equal(suggest('No crashes after launch.'), null);
});
