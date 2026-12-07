import test from 'node:test';
import assert from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
function read(p) { return readFileSync(join(ROOT, p), 'utf8'); }

test('LICENSE exists with exact copyright line', () => {
  assert.ok(existsSync(join(ROOT, 'LICENSE')));
  assert.ok(read('LICENSE').includes('Copyright (c) 2026 Asdale Dynamics, LLC'));
});

test('README has Usage section with copy-paste commands', () => {
  const rm = read('README.md');
  assert.ok(/^#+\s*Usage$/m.test(rm), 'README missing Usage heading');
  assert.ok(rm.includes('site/index.html'), 'README missing command to open site');
  assert.ok(rm.includes('python3 -m http.server 8000'), 'README missing local server command');
  assert.ok(rm.includes('npm test'), 'README missing test command');
  assert.ok(rm.includes('Asdale Dynamics, LLC'), 'README missing credit');
});

test('docs folder has 3+ markdown guides', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter(f => f.endsWith('.md'));
  assert.ok(docs.length >= 3, `expected >=3 docs, got ${docs.length}`);
});

test('site HTML files exist', () => {
  for (const f of ['index.html', 'what-leaves-your-device.html', 'opt-out-of-training.html', 'local-only-ai.html', 'safety-checklist.html']) {
    assert.ok(existsSync(join(ROOT, 'site', f)), `missing site/${f}`);
  }
});

test('HTML internal links resolve to existing local files', () => {
  const htmlFiles = readdirSync(join(ROOT, 'site')).filter(f => f.endsWith('.html'));
  for (const f of htmlFiles) {
    const html = read(join('site', f));
    const links = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    for (const link of links) {
      if (link.startsWith('http') || link.startsWith('mailto:') || link.startsWith('#')) continue;
      assert.ok(existsSync(join(ROOT, 'site', link)), `broken link in ${f}: ${link}`);
    }
  }
});

test('HTML pages contain no parent-directory links that break over HTTP', () => {
  const htmlFiles = readdirSync(join(ROOT, 'site')).filter(f => f.endsWith('.html'));
  for (const f of htmlFiles) {
    const html = read(join('site', f));
    assert.ok(!html.includes('href="../'), `${f} contains a parent-directory link that breaks over HTTP`);
  }
});

test('docs total word count is 3000+', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter(f => f.endsWith('.md'));
  let total = 0;
  for (const f of docs) {
    total += read(join('docs', f)).split(/\s+/).filter(Boolean).length;
  }
  assert.ok(total >= 3000, `total doc words ${total} < 3000`);
});

test('no stubs, TODOs, or placeholder content in README and docs', () => {
  const files = ['README.md', ...readdirSync(join(ROOT, 'docs')).filter(f => f.endsWith('.md')).map(f => join('docs', f))];
  for (const f of files) {
    const c = read(f).toLowerCase();
    assert.ok(!c.includes('todo'), `TODO found in ${f}`);
    assert.ok(!c.includes('fixme'), `FIXME found in ${f}`);
    assert.ok(!c.includes('placeholder'), `placeholder found in ${f}`);
    assert.ok(!c.includes('lorem'), `lorem ipsum found in ${f}`);
    assert.ok(!c.includes('tbd'), `TBD found in ${f}`);
  }
});
