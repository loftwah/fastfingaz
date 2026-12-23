import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const [revision = 'HEAD', ...extra] = process.argv.slice(2);
assert(!extra.length && /^(HEAD|[0-9a-f]{7,40})$/.test(revision), 'Expected one Git commit');
const sha = execFileSync('git', ['rev-parse', '--verify', revision + '^{commit}'], {
  encoding: 'utf8',
}).trim();

const project = 'thinktype';
const host = 'fastfingaz.loftwah.com';
const oldHost = 'thinktype.loftwah.com';
const pages = 'thinktype-7sb.pages.dev';

function readDeployment() {
  // Project responses can contain configuration. Only report the verified release identity.
  let data;
  try {
    data = JSON.parse(
      execFileSync('cf', ['pages', 'get', project], {
        encoding: 'utf8',
        timeout: 15000,
        stdio: 'pipe',
      }),
    );
  } catch {
    throw new Error(
      'Could not read the thinktype Pages project. Check cf and its signed-in account.',
    );
  }
  assert(data.id && data.name === project && data.production_branch === 'main', 'Wrong project');
  for (const domain of [host, oldHost, pages]) {
    assert(data.domains.includes(domain), 'Missing Pages domain ' + domain);
  }
  const deployment = data.canonical_deployment;
  assert.equal(deployment.project_name, project);
  assert.equal(deployment.environment, 'production');
  assert.equal(deployment.latest_stage.status, 'success');
  assert.equal(deployment.deployment_trigger.metadata.branch, 'main');
  assert.equal(deployment.deployment_trigger.metadata.commit_hash, sha, 'Wrong live revision');
  assert.match(deployment.id, /^[a-f0-9-]{36}$/);
  assert.equal(deployment.url, 'https://' + deployment.id.slice(0, 8) + '.' + pages);
  return deployment;
}

function digest(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function read(url) {
  return fetch(url, { signal: AbortSignal.timeout(10000), redirect: 'manual', cache: 'no-store' });
}

const live = readDeployment();
const redirect = await read('https://' + oldHost + '/metrics');
assert.equal(redirect.status, 301);
assert.equal(redirect.headers.get('location'), 'https://' + host + '/metrics');
await redirect.body?.cancel();

for (const [route, file] of [
  ['/', 'site/index.html'],
  ['/metrics', 'site/metrics.html'],
  ['/assets/cards/landscape.png', 'docs/art/share/fastfingaz-landscape.png'],
]) {
  const expected = digest(
    execFileSync('git', ['show', sha + ':' + file], { maxBuffer: 8 * 1024 * 1024 }),
  );
  for (const origin of [live.url, 'https://' + host]) {
    const response = await read(origin + route);
    assert.equal(response.status, 200, origin + route);
    assert.equal(digest(Buffer.from(await response.arrayBuffer())), expected, origin + route);
  }
  console.log(route, expected);
}
assert.equal(readDeployment().id, live.id, 'Deployment changed during verification');
console.log('Verified', project, 'main', sha, live.id);
