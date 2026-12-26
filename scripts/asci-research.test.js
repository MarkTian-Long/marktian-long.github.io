'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const research = require('../tools/asci/research.js');

function replay(...actions) {
  let s = research.create();
  for (const entry of actions) {
    const [name, data] = Array.isArray(entry) ? entry : [entry];
    const next = research.advance(s, name, data);
    assert.notEqual(next, s, 'expected transition ' + name);
    s = next;
  }
  return s;
}
const normal = ['start', 'insert', 'independent', 'receive', 'approve', 'compose', 'sign'];

test('a restricted protocol forbids insertion and still produces a limited report', () => {
  const s = replay(['start', { allow: false }], 'independent', 'compose', 'sign');
  assert.equal(research.advance(s, 'insert'), s);
  const m = research.manifest(s);
  assert.equal(m.nodes.length, 9);
  assert.equal(m.report.confirmed, true);
  assert.match(m.report.text, /待补证/);
  assert.deepEqual(m.counts, { materials: 3, studies: 3, eligible: 1, pending: 1, background: 1 });
  const declined = replay('start', 'decline', 'independent', 'compose');
  assert.equal(research.manifest(declined).nodes.length, 9);
  assert.equal(research.advance(declined, 'receive'), declined);
});

test('independent work survives failure, retry, withdrawal and changed group labels', () => {
  const failed = replay('start', 'insert', 'independent', 'fail');
  assert.equal(research.advance(failed, 'insert'), failed);
  const received = research.advance(failed, 'receive');
  assert.equal(research.manifest(received).counts.eligible, 1);
  const signed = replay(...normal);
  const v1 = research.manifest(signed);
  assert.equal(v1.nodes.length, 10);
  assert.equal(v1.nodes[5].id, 'citation-chase');
  assert.equal(v1.effects.B, -10);
  assert.equal(v1.effects.A, 10);
  assert.match(v1.report.text, /方向相反/);
  const stillValid = research.advance(signed, 'fail');
  assert.deepEqual(research.manifest(stillValid).report, v1.report);
  const withdrawn = research.advance(stillValid, 'withdraw');
  const gap = research.advance(withdrawn, 'fail');
  assert.equal(research.manifest(gap).effects.B, null);
  assert.equal(research.manifest(gap).report, null);
  assert.equal(research.advance(gap, 'approve'), gap);
  assert.equal(research.manifest(gap).counts.materials, 3);
  const pending = research.advance(gap, 'receive');
  assert.equal(research.manifest(pending).report, null);
  assert.equal(research.advance(pending, 'compose'), pending);
  const corrected = ['approve', 'compose', 'sign'].reduce((s, op) => research.advance(s, op), pending);
  const v2 = research.manifest(corrected);
  assert.deepEqual(v2.counts, v1.counts);
  assert.equal(v2.counts.studies, 3);
  assert.equal(v2.counts.materials, 4);
  assert.equal(v2.nodes.length, 10);
  assert.equal(v2.nodes[5].runs, 4);
  assert.deepEqual(v2.independent, v1.independent);
  assert.equal(v2.effects.B, 10);
  assert.match(v2.report.text, /均观察到提高/);
  assert.doesNotMatch(v2.report.text, /方向相反/);
  assert.equal(research.manifest(research.advance(corrected, 'undo')).report, null);
  assert.equal(research.verify(JSON.parse(JSON.stringify(v2))), true);
  assert.equal(research.verify({...v2, packet:'wrong-version'}), false);
  v2.materials.find(x => x.id === 'B2').control[0] = 1;
  assert.equal(research.verify(v2), false);
});

test('second review requires a dispute, independent rationale and simulated reviewer authority', () => {
  const s = replay('start', 'insert', 'receive', 'dispute');
  assert.equal(research.advance(s, 'approve'), s);
  assert.equal(research.advance(s, 'adjudicate'), s);
  const decision = { verdict: 'opposite', reason: 'B2 日志显示提醒组比对照组低十个百分点' };
  assert.equal(research.advance(s, 'initial', decision), s);
  const r = research.advance(s, 'role', { reviewer: true });
  assert.equal(research.advance(r, 'initial', {...decision, reason:'   '}), r);
  const a = research.advance(r, 'initial', decision);
  assert.equal(research.advance(a, 'adjudicate', {...decision, verdict: 'higher'}), a);
  const b = research.advance(a, 'adjudicate', decision);
  assert.equal(research.manifest(b).effects.B, -10);
  assert.ok(research.manifest(b).events.some(e => e.data.reason === decision.reason));
});

test('rates use denominators, with missing or invalid groups held out', () => {
  assert.equal(research.difference({reminder:[9,10],control:[3,5]}), 30);
  assert.equal(research.difference({reminder:[0,0],control:[3,5]}), null);
});

test('the nine-step plan exposes scoped local results and tracks the dependency of the comparison', () => {
  const initial = research.manifest(replay('start'));
  assert.deepEqual(initial.nodes.find(n=>n.id==='db-search').output,['A1 v1','B1 v1','C1 v1']);
  assert.deepEqual(initial.nodes.find(n=>n.id==='fulltext-read').output.missing,['B2']);
  const m = research.manifest(replay(...normal));
  assert.deepEqual(m.nodes.find(n=>n.id==='contradiction-detect').output.refs,['A1 v1','B2 v1']);
  assert.equal(m.history[0].claims.find(x=>x.id==='comparison').text.includes('方向相反'),true);
});
