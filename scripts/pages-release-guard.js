'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { comparePostBodies } = require('./check-blog-body-integrity');

const ROOT = path.resolve(__dirname, '..');
const SHA = /^[a-f0-9]{40}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ENVIRONMENT = 'github-pages';

function git(args, rootDir = ROOT) {
  return execFileSync('git', args, { cwd: rootDir, encoding: 'utf8' }).trim();
}

function requireSha(value, label) {
  if (typeof value !== 'string' || !SHA.test(value)) throw new Error(label + ' must be a complete lowercase commit SHA');
  return value;
}

function orderedRows(rows, label) {
  if (!Array.isArray(rows) || rows.some(row => !Number.isSafeInteger(row?.id) || !Number.isFinite(Date.parse(row.created_at)))) {
    throw new Error('Invalid GitHub ' + label + ' response');
  }
  return [...rows].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id);
}

// This is a deployment receipt/baseline, not a record of human editorial approval.
async function selectPublishedBase(deployments, loadStatuses, verifyReceipt) {
  if (typeof verifyReceipt !== 'function') throw new Error('Missing Pages deployment receipt verification');
  for (const deployment of orderedRows(deployments, 'deployments')) {
    if (deployment.environment !== ENVIRONMENT || deployment.ref !== 'main') throw new Error('Unexpected Pages deployment environment or branch');
    requireSha(deployment.sha, 'Deployment SHA');
    const [latest] = orderedRows(await loadStatuses(deployment.id), 'deployment statuses');
    if (!latest || latest.environment !== ENVIRONMENT) throw new Error('No trustworthy current status for Pages deployment');
    if (latest.state === 'success') {
      await verifyReceipt(deployment, latest);
      return deployment.sha;
    }
    if (latest.state === 'failure' || latest.state === 'error') continue;
    throw new Error('Pages deployment state cannot establish the published baseline: ' + latest.state);
  }
  throw new Error('No successful Pages deployment found; stop rather than assume a baseline');
}

async function verifyActionsReceipt(deployment, status, repository, loadJob, loadRun) {
  const prefix = 'https://github.com/' + repository + '/actions/runs/';
  if (typeof status.log_url !== 'string' || !status.log_url.startsWith(prefix)) {
    throw new Error('Published status is missing its GitHub Actions job receipt');
  }
  const match = /^(\d+)\/job\/(\d+)$/.exec(status.log_url.slice(prefix.length));
  if (!match) throw new Error('Unexpected Pages job receipt URL');
  const runId = Number(match[1]), jobId = Number(match[2]);
  if (!Number.isSafeInteger(runId) || !Number.isSafeInteger(jobId)) throw new Error('Invalid Pages job receipt identifiers');
  const job = await loadJob(jobId);
  const run = await loadRun(runId);
  if (job?.id !== jobId || job.run_id !== runId || job.head_sha !== deployment.sha ||
      job.status !== 'completed' || job.conclusion !== 'success' || job.name !== 'deploy' ||
      !Array.isArray(job.steps) ||
      !job.steps.some(step => step.name === 'Deploy to GitHub Pages' && step.status === 'completed' && step.conclusion === 'success') ||
      run?.id !== runId || run.head_sha !== deployment.sha || run.head_branch !== 'main' ||
      run.path !== '.github/workflows/deploy.yml' || run.status !== 'completed' || run.conclusion !== 'success' ||
      !['push', 'workflow_dispatch'].includes(run.event)) {
    throw new Error('Pages deployment receipt does not match a successful main deployment workflow job; investigate before publishing');
  }
}

function exactHistorySlugs(changed) {
  return changed.map(file => {
    const match = /^tools\/blog\/posts\/([a-z0-9]+(?:-[a-z0-9]+)*)\.html$/.exec(file);
    if (!match) throw new Error('Unexpected historical article path: ' + file);
    return match[1];
  }).sort();
}

function validateDispatch({ actualBase, actualHead, expectedBase, expectedHead, expectedHistory, changed }) {
  if (requireSha(expectedBase, 'Expected base') !== requireSha(actualBase, 'Published base')) throw new Error('Published base changed; review the new diff before dispatch');
  if (requireSha(expectedHead, 'Expected head') !== requireSha(actualHead, 'Target head')) throw new Error('Target commit changed; review the new diff before dispatch');
  const slugs = expectedHistory === '' ? [] : (typeof expectedHistory === 'string' ? expectedHistory.split(',') : null);
  if (!slugs || slugs.some(slug => !SLUG.test(slug)) || new Set(slugs).size !== slugs.length) throw new Error('Expected history must be a comma-separated unique slug list or empty');
  if (JSON.stringify(slugs.sort()) !== JSON.stringify(exactHistorySlugs(changed))) throw new Error('Historical change scope differs from the dispatch inputs; review the exact diff');
}

function verifyHistoricalChange({ event, ...details }) {
  if (event === 'push') {
    if (details.changed.length) throw new Error('Automatic publication blocked: historical article bodies changed. Review exact changes before the existing manual publication path.');
  } else if (event === 'workflow_dispatch') {
    validateDispatch(details);
  } else {
    throw new Error('Unexpected publication event');
  }
}

function writeOutput(name, value) {
  if (!process.env.GITHUB_OUTPUT) throw new Error('Missing GitHub output file');
  fs.appendFileSync(process.env.GITHUB_OUTPUT, name + '=' + value + '\n');
}

async function loadPublishedBase(env = process.env) {
  // Only the repository's GitHub API, using the ephemeral read-only workflow token.
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(env.GITHUB_REPOSITORY || '') || env.GITHUB_API_URL !== 'https://api.github.com' || !env.GITHUB_TOKEN) {
    throw new Error('Missing trusted GitHub Actions repository/API context');
  }
  const repoUrl = env.GITHUB_API_URL + '/repos/' + env.GITHUB_REPOSITORY;
  const url = repoUrl + '/deployments';
  async function getJson(endpoint) {
    const response = await fetch(endpoint, {
      headers: { accept: 'application/vnd.github+json', authorization: 'Bearer ' + env.GITHUB_TOKEN, 'X-GitHub-Api-Version': '2022-11-28' },
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error('GitHub deployment lookup failed: HTTP ' + response.status);
    return response.json();
  }
  const deployments = await getJson(url + '?environment=github-pages&per_page=30');
  return selectPublishedBase(deployments, id => getJson(url + '/' + id + '/statuses?per_page=100'),
    (deployment, status) => verifyActionsReceipt(deployment, status, env.GITHUB_REPOSITORY,
      id => getJson(repoUrl + '/actions/jobs/' + id), id => getJson(repoUrl + '/actions/runs/' + id)));
}

function assertAncestor(base, head) {
  try { git(['merge-base', '--is-ancestor', requireSha(base, 'Published base'), requireSha(head, 'Target head')]); }
  catch { throw new Error('Published base is absent or not an ancestor of the target; stop and investigate'); }
}

async function main(argv = process.argv.slice(2), env = process.env) {
  const target = requireSha(env.GITHUB_SHA, 'Workflow commit');
  if (env.GITHUB_REF !== 'refs/heads/main' || git(['rev-parse', 'HEAD']) !== target) throw new Error('Checkout is not the immutable main workflow commit');
  if (argv.length === 1 && argv[0] === '--resolve-base') {
    const base = await loadPublishedBase(env);
    assertAncestor(base, target);
    writeOutput('published_base', base);
    console.log('Published Pages baseline: ' + base);
    return;
  }
  if (argv.length) throw new Error('Unexpected release guard arguments');
  const base = requireSha(env.PUBLISHED_BASE, 'Published base');
  assertAncestor(base, target);
  const result = comparePostBodies({ baseRef: base });
  console.log('Published base: ' + base + '\nTarget: ' + target);
  console.log('Changed historical bodies: ' + (result.changed.join(', ') || '(none)'));
  console.log('Cumulative changed paths:\n' + git(['diff', '--name-status', base, target, '--']));
  verifyHistoricalChange({ event: env.GITHUB_EVENT_NAME, actualBase: base, actualHead: target,
    expectedBase: env.EXPECTED_BASE, expectedHead: env.EXPECTED_HEAD,
    expectedHistory: env.EXPECTED_HISTORY, changed: result.changed });
  if (env.GITHUB_EVENT_NAME === 'workflow_dispatch') {
    console.log('Manual dispatch version and declared history scope match (not proof of human approval).');
  }
  console.log('PASS published-history guard');
}

if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { selectPublishedBase, verifyActionsReceipt, validateDispatch, verifyHistoricalChange, main };
