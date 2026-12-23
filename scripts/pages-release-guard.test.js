'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const { selectPublishedBase, validateDispatch, verifyHistoricalChange } = require('./pages-release-guard');
const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const stale = 'c'.repeat(40);
const deployment = (id, sha = base) => ({ id, sha, ref: 'main', environment: 'github-pages', created_at: `2026-12-20T00:00:0${id}Z` });
const status = state => [{ state, environment: 'github-pages', id: 1, created_at: '2026-12-20T00:00:01Z' }];
const selectForTest = (records, loadStatuses) => selectPublishedBase(records, loadStatuses, async () => {});

test('published base is successful github-pages deployment, not immediate push', async () => {
  const selected = await selectForTest([deployment(1), deployment(2, stale)], async id => status(id === 2 ? 'failure' : 'success'));
  assert.equal(selected, base);
});
test('published base selection fails closed if there is no verifiable success', async () => {
  await assert.rejects(selectPublishedBase([deployment(1)], async () => status('success')), /Missing Pages deployment receipt verification/);
  await assert.rejects(selectPublishedBase([deployment(1)], async () => status('success'), async () => { throw new Error('receipt mismatch'); }), /receipt mismatch/);
  for (const state of ['in_progress', 'pending', 'queued', 'waiting', 'inactive', 'unknown']) {
    await assert.rejects(selectForTest([deployment(1)], async () => status(state)));
  }
  await assert.rejects(selectForTest([], async () => []));
  await assert.rejects(selectForTest([deployment(1)], async () => { throw new Error('network unavailable'); }), /network unavailable/);
  await assert.rejects(selectForTest([deployment(1)], async () => []));
  await assert.rejects(selectForTest([{ ...deployment(1), ref: 'other' }], async () => status('success')));
});
test('manual dispatch pins exact base, head and historical scope rather than claiming approval', () => {
  const values = { actualBase: base, actualHead: head, expectedBase: base, expectedHead: head, expectedHistory: 'example', changed: ['tools/blog/posts/example.html'] };
  assert.doesNotThrow(() => validateDispatch(values));
  for (const delta of [{ expectedBase: stale }, { expectedHead: stale }, { expectedHistory: '' }, { expectedHistory: 'example,other' }, { changed: ['tools/blog/posts/example.html', 'tools/blog/posts/other.html'] }]) {
    assert.throws(() => validateDispatch({ ...values, ...delta }));
  }
  assert.doesNotThrow(() => validateDispatch({ ...values, expectedHistory: '', changed: [] }));
});
test('automatic publication retains historical protection even with dispatch-style inputs', () => {
  const details = { actualBase: base, actualHead: head, expectedBase: base, expectedHead: head, expectedHistory: 'example', changed: ['tools/blog/posts/example.html'] };
  assert.throws(() => verifyHistoricalChange({ event: 'push', ...details }), /Automatic publication blocked/);
  assert.doesNotThrow(() => verifyHistoricalChange({ event: 'push', ...details, changed: [] }));
  assert.throws(() => verifyHistoricalChange({ event: 'schedule', ...details }));
  assert.doesNotThrow(() => verifyHistoricalChange({ event: 'workflow_dispatch', ...details }));
});
test('published base rejects ambiguous status and uses latest status on a deployment', async () => {
  await assert.rejects(selectForTest([deployment(1)], async () => [
    ...status('success'),
    { ...status('pending')[0], id: 2, created_at: '2026-12-20T00:00:02Z' },
  ]));
  await assert.rejects(selectForTest([{ ...deployment(1), sha: 'not-a-sha' }], async () => status('success')));
});

test('selected published success must have an independently matching Actions deployment receipt', async () => {
  const { verifyActionsReceipt } = require('./pages-release-guard');
  const repository = 'owner/repo';
  const deploymentStatus = { ...status('success')[0], log_url: 'https://github.com/owner/repo/actions/runs/10/job/20' };
  const job = { id: 20, run_id: 10, head_sha: base, status: 'completed', conclusion: 'success', name: 'deploy',
    steps: [{ name: 'Deploy to GitHub Pages', status: 'completed', conclusion: 'success' }] };
  const run = { id: 10, head_sha: base, head_branch: 'main', status: 'completed', conclusion: 'success', path: '.github/workflows/deploy.yml', event: 'push' };
  const verify = (jobRecord = job, runRecord = run, receipt = deploymentStatus) =>
    verifyActionsReceipt(deployment(1), receipt, repository, async () => jobRecord, async () => runRecord);
  await assert.doesNotReject(verify());
  await assert.rejects(verify({ ...job, head_sha: stale }));
  await assert.rejects(verify({ ...job, steps: [] }));
  await assert.rejects(verify(job, { ...run, head_branch: 'other' }));
  await assert.rejects(verify(job, { ...run, path: '.github/workflows/other.yml' }));
  await assert.rejects(verify(job, run, { ...deploymentStatus, log_url: 'https://other.example/owner/repo/actions/runs/10/job/20' }));
});
