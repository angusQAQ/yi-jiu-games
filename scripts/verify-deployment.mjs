import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const base = new URL(process.env.DEPLOY_URL);
if (!base.pathname.endsWith('/')) base.pathname += '/';
assert.equal(base.protocol, 'https:', 'Verify an HTTPS production URL');
const commit = process.env.EXPECTED_SHA;
assert.match(commit || '', /^[0-9a-f]{40}$/);
const directory = resolve(process.env.DEPLOY_DIR);
const files = ['index.html', 'app.js', 'style.css', 'deployment.json'];
const expected = new Map();
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
for (const file of files) expected.set(file, digest(await readFile(resolve(directory, file))));

let failure;
for (let attempt = 1; attempt <= 12; attempt++) {
  try {
    for (const file of files) {
      const url = new URL(file, base);
      url.searchParams.set('deployment', commit);
      url.searchParams.set('attempt', String(attempt));
      const response = await fetch(url, {
        headers: { 'cache-control': 'no-cache' },
        signal: AbortSignal.timeout(15000)
      });
      assert.equal(response.status, 200, file + ': HTTP ' + response.status);
      const bytes = Buffer.from(await response.arrayBuffer());
      assert.equal(digest(bytes), expected.get(file), file + ': stale or different deployed bytes');
      if (file === 'deployment.json') assert.equal(JSON.parse(bytes.toString()).commit, commit);
    }
    console.log('Verified ' + base.href + ': commit ' + commit + ', HTML, app, stylesheet and version marker match the shared bundle.');
    if (process.env.GITHUB_STEP_SUMMARY) {
      const { appendFile } = await import('node:fs/promises');
      await appendFile(process.env.GITHUB_STEP_SUMMARY, 'Verified production: ' + base.href + '\nCommit: ' + commit + '\n');
    }
    process.exit(0);
  } catch (error) {
    failure = error;
    console.log('Deployment verification attempt ' + attempt + '/12: ' + error.message);
    if (attempt < 12) await new Promise(resolve => setTimeout(resolve, 5000));
  }
}
throw failure;
