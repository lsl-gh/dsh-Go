import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const preload = fileURLToPath(new URL('../../ohos/preload.mjs', import.meta.url));

const fallbackProbe = `
  const grapheme = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  assert.equal(grapheme.resolvedOptions().granularity, 'grapheme');
  assert.deepEqual(Array.from(grapheme.segment('a👨‍👩‍👧‍👦bé🇨🇳'), part => part.segment), ['a', '👨‍👩‍👧‍👦', 'b', 'é', '🇨🇳']);
  assert.deepEqual(Array.from(grapheme.segment('ab')), [
    { segment: 'a', index: 0, input: 'ab' },
    { segment: 'b', index: 1, input: 'ab' },
  ]);
  assert.equal(grapheme.segment('ab').containing(1).segment, 'b');
  assert.equal(grapheme.segment('ab').containing(2), undefined);
  const word = new Intl.Segmenter('en', { granularity: 'word' });
  assert.deepEqual(word.resolvedOptions(), { locale: 'en', granularity: 'word' });
  assert.deepEqual(Array.from(word.segment('Hello, world!'), part => [part.segment, part.isWordLike]),
    [['Hello', true], [',', false], [' ', false], ['world', true], ['!', false]]);
  assert.equal(Array.from(word.segment('你好世界'), part => part.segment).join(''), '你好世界');
  const sentence = new Intl.Segmenter('en', { granularity: 'sentence' });
  assert.deepEqual(Array.from(sentence.segment('Hi there. How are you? Fine!'), part => part.segment),
    ['Hi there. ', 'How are you? ', 'Fine!']);
  assert.deepEqual(Array.from(sentence.segment('a\\nb'), part => part.segment), ['a\\n', 'b']);
  console.log('ok');
`;

// The native constructor only crashes with small-icu data, so a full-ICU Linux
// Node never takes the fallback branch: replace process.config.variables before
// preload, or remove the constructor to exercise the missing-API path.
function run(setup, script) {
  const work = mkdtempSync(join(tmpdir(), 'ohos-segmenter-'));
  try {
    const preimport = join(work, 'setup.mjs');
    writeFileSync(preimport, setup);
    const result = spawnSync(process.execPath,
      ['--jitless', '--import', preimport, '--import', preload, '--input-type=module', '--eval', script],
      { encoding: 'utf8', timeout: 15000, env: { ...process.env, NODE_OPTIONS: '' } });
    assert.ifError(result.error);
    assert.equal(result.signal, null, result.stderr);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), 'ok');
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

test('small-icu replaces the native Intl.Segmenter with the pure-JS fallback', () => {
  run(`
    globalThis.__nativeSegmenter = Intl.Segmenter;
    Object.defineProperty(process, 'config', { configurable: true, value: {
      ...process.config, variables: { ...process.config.variables, icu_small: true },
    } });
  `, `import assert from 'node:assert/strict';
    assert.notEqual(Intl.Segmenter, globalThis.__nativeSegmenter);
    ${fallbackProbe}`);
});

test('a missing Intl.Segmenter is provided by the fallback', () => {
  run('delete Intl.Segmenter;', `import assert from 'node:assert/strict';\n${fallbackProbe}`);
});

test('full-ICU Node keeps the native Intl.Segmenter', () => {
  run('globalThis.__nativeSegmenter = Intl.Segmenter;', `
    import assert from 'node:assert/strict';
    assert.equal(Intl.Segmenter, globalThis.__nativeSegmenter);
    console.log('ok');
  `);
});
