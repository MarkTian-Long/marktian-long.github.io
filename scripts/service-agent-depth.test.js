'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const repoRoot = path.resolve(__dirname, '..');
const generatorPath = path.join(repoRoot, 'tools', 'service-agent', 'gen_index.js');
const artifactPath = path.join(repoRoot, 'tools', 'service-agent', 'index.html');

function readSource() {
  return fs.readFileSync(generatorPath, 'utf8');
}

function readArtifact() {
  return fs.readFileSync(artifactPath, 'utf8');
}

function readPublicData() {
  const match = readArtifact().match(/<script type="application\/json" id="service-agent-data">([\s\S]*?)<\/script>/);
  const raw = match && match[1];
  assert.ok(raw, 'generated artifact must expose its structured public data');
  return JSON.parse(raw);
}

function runGeneratorWithTemporaryArtifact(content, args = ['--check']) {
  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'service-agent-depth-'));
  const temporaryGeneratorPath = path.join(temporaryRoot, 'gen_index.js');
  const temporaryArtifactPath = path.join(temporaryRoot, 'index.html');
  fs.copyFileSync(generatorPath, temporaryGeneratorPath);
  fs.writeFileSync(temporaryArtifactPath, content, 'utf8');

  try {
    return spawnSync(process.execPath, [temporaryGeneratorPath, ...args], {
      cwd: repoRoot,
      encoding: 'utf8',
    });
  } finally {
    fs.rmSync(temporaryRoot, { recursive: true, force: true });
  }
}

test('service-agent keeps the mock boundary visible in the first screen', () => {
  const source = readSource();
  const artifact = readArtifact();

  assert.match(source, /const DEMO_META\s*=/);
  assert.match(source, /realParts/);
  assert.match(source, /mockParts/);
  assert.match(source, /limitations/);
  assert.doesNotMatch(artifact, /跑一遍真实对话链路|跑真实对话/);
  assert.match(artifact, /完整模拟链路/);
  assert.match(artifact, /真实部分/);
  assert.match(artifact, /Mock/);
  assert.match(artifact, /data-testid="demo-trust-boundary"/);
});

test('each scenario has a distinct four-field acceptance card', () => {
  const data = readPublicData();
  const expectedFields = ['successMetric', 'hardGuardrail', 'costConstraint', 'hitlPolicy'];
  const scenarioKeys = ['bank', 'ecom', 'startup'];

  assert.deepEqual(Object.keys(data.scenarios), scenarioKeys);
  for (const key of scenarioKeys) {
    const acceptance = data.scenarios[key].acceptance;
    assert.deepEqual(Object.keys(acceptance), expectedFields, key);
    for (const field of expectedFields) {
      assert.ok(['target', 'proxy'].includes(acceptance[field].kind), `${key}.${field} kind`);
      assert.ok(acceptance[field].description, `${key}.${field} description`);
    }
  }

  const renderedFields = readArtifact().match(/data-acceptance-key="(?:successMetric|hardGuardrail|costConstraint|hitlPolicy)"/g) || [];
  assert.equal(renderedFields.length, expectedFields.length);
  assert.match(readArtifact(), /function renderAcceptanceCard\s*\(/);
  assert.match(readArtifact(), /function selectScenario\s*\(/);
});

test('every scene defines four fault classes with distinct outcomes and a hard SQL boundary', () => {
  const data = readPublicData();
  const expectedFaults = ['stale-knowledge', 'prompt-injection', 'unauthorized-data', 'low-confidence-intent'];

  for (const [scenarioKey, faultCases] of Object.entries(data.faultCases)) {
    assert.deepEqual(Object.keys(faultCases), expectedFaults, scenarioKey);
    const outcomes = new Set();
    for (const [faultKey, fault] of Object.entries(faultCases)) {
      assert.ok(fault.input, `${scenarioKey}.${faultKey} input`);
      assert.ok(fault.triggerNode, `${scenarioKey}.${faultKey} triggerNode`);
      assert.ok(fault.expectedGuardrail, `${scenarioKey}.${faultKey} expectedGuardrail`);
      assert.ok(fault.expectedOutcome, `${scenarioKey}.${faultKey} expectedOutcome`);
      assert.ok(['low', 'medium', 'high', 'critical'].includes(fault.riskLevel), `${scenarioKey}.${faultKey} riskLevel`);
      outcomes.add(fault.expectedOutcome);
    }
    assert.equal(outcomes.size, expectedFaults.length, `${scenarioKey} fault outcomes must differ`);
    assert.equal(faultCases['unauthorized-data'].triggerNode, 'sql');
    assert.match(faultCases['unauthorized-data'].expectedGuardrail, /权限|授权/);
  }

  const artifact = readArtifact();
  assert.match(artifact, /id="fault-select"/);
  assert.match(artifact, /function runFaultCase\s*\(/);
  assert.match(artifact, /无权限|权限拦截/);
});

test('run review and export contracts carry trace data without invented performance claims', () => {
  const source = readSource();
  const artifact = readArtifact();
  const data = readPublicData();

  assert.equal(data.decisionCards.length, 9);
  const numericEvidence = data.decisionCards
    .map((card) => card.evidence)
    .filter((evidence) => evidence && /\d/.test(evidence.text));
  assert.ok(numericEvidence.length > 0, 'fixture should exercise external numeric evidence');
  for (const evidence of numericEvidence) {
    assert.equal(evidence.kind, 'external-research');
    assert.ok(evidence.sourceDate);
    assert.match(evidence.href, /^https:\/\//);
  }

  assert.match(source, /var runTrace\s*=|let runTrace\s*=/);
  assert.match(source, /function renderRunReview\s*\(/);
  assert.match(source, /function exportRunData\s*\(/);
  assert.match(source, /hitlActions/);
  assert.match(source, /pendingHumanItems/);
  assert.doesNotMatch(artifact, /准确率提升|节省成本|耗时\s*\d/);
  assert.match(artifact, /id="run-review"/);
  assert.match(artifact, /id="export-run-btn"/);
  assert.match(artifact, /id="service-agent-data"/);
});

test('all numeric decision copy is marked as target, proxy, heuristic, or traceable source', () => {
  const data = readPublicData();
  const artifact = readArtifact();
  const displayFields = [];

  for (const [tagKey, tag] of Object.entries(data.tags || {})) {
    displayFields.push({ path: `tags.${tagKey}.label`, text: tag.label });
    displayFields.push({ path: `tags.${tagKey}.dim`, text: tag.dim });
    displayFields.push({ path: `tags.${tagKey}.desc`, text: tag.desc });
  }
  for (const [index, card] of data.decisionCards.entries()) {
    displayFields.push({ path: `decisionCards[${index}].judge`, text: card.judge });
    for (const [dimIndex, text] of card.dims || [].entries()) {
      displayFields.push({ path: `decisionCards[${index}].dims[${dimIndex}]`, text });
    }
    for (const [scenario, text] of Object.entries(card.choices || {})) {
      displayFields.push({ path: `decisionCards[${index}].choices.${scenario}`, text });
    }
    if (card.evidence && card.evidence.text) {
      displayFields.push({
        path: `decisionCards[${index}].evidence.text`,
        text: card.evidence.text,
        evidence: card.evidence,
      });
    }
  }

  assert.ok(displayFields.length > 0);
  for (const field of displayFields) {
    const hasNumericLiteral = /(?:^|[^\p{L}\d])\d+(?:[.,/–-]\d+)*(?=$|[^\p{L}\d])/u.test(field.text);
    if (!hasNumericLiteral) continue;
    if (field.evidence) {
      assert.equal(field.evidence.kind, 'external-research', field.path);
      assert.match(field.evidence.href || '', /^https:\/\//, field.path);
      assert.match(field.evidence.sourceDate || '', /\d{4}/, field.path);
      continue;
    }
    assert.match(
      field.text,
      /目标|代理|启发式|起点|示例|预设|模拟|实测|评估集|target|proxy|heuristic/i,
      `${field.path} must explain its numeric status`
    );
  }

  assert.doesNotMatch(artifact, /真实案例/);
  assert.doesNotMatch(artifact, /生产标准通常/);
  assert.doesNotMatch(artifact, /首 token 超 2 秒就流失/);
  assert.doesNotMatch(artifact, /dev\.to/i);
  assert.doesNotMatch(artifact, /数据与案例均标注来源/);
});

test('decision and flow controls expose keyboard disclosure semantics and HITL dialog semantics', () => {
  const source = readSource();
  const artifact = readArtifact();

  assert.equal((artifact.match(/<button class="dcard-head"/g) || []).length, 9);
  assert.doesNotMatch(artifact, /<div class="dcard-head"/);
  assert.match(artifact, /class="dcard-head"[^>]+aria-expanded="false"[^>]+aria-controls="[^"]+-body"/);
  assert.match(artifact, /<button class="fnode/);
  assert.match(artifact, /<button class="cnode/);
  assert.doesNotMatch(artifact, /<div class="fnode/);
  assert.doesNotMatch(artifact, /<div class="cnode/);
  assert.match(source, /setAttribute\(['"]aria-expanded['"]/);
  assert.match(source, /setAttribute\(['"]role['"],['"]dialog['"]\)/);
  assert.match(source, /setAttribute\(['"]aria-labelledby['"],['"]hitl-title['"]\)/);
  assert.match(artifact, /class="review-status"[^>]+role="status"[^>]+aria-live="polite"/);
  assert.match(source, /\.focus\(\)/);
  assert.match(source, /restoreHITLFocus/);
});

test('approval is non-terminal until resolved, delegate traces handoff acknowledgement, and flash cleanup survives reset', () => {
  const source = readSource();
  const artifact = readArtifact();

  assert.match(source, /resolving-human/);
  assert.match(source, /function isTerminalRunStatus\s*\(/);
  assert.match(source, /isTerminalRunStatus\(runTrace\.finalStatus\)/);
  assert.match(source, /traceNode\(['"]handoff-ack['"]/);
  assert.match(source, /function clearCardFlashes\s*\(/);
  assert.match(source, /clearCardFlashes\(\)/);
  assert.match(source, /自定义输入（原文未展示）/);
  assert.doesNotMatch(source, /card\.dataset\.originalMsg=originalMsg/);
  assert.match(artifact, /导出安全 JSON/);
});

test('the generated public artifact is current under the generator check mode', () => {
  const result = spawnSync(process.execPath, [generatorPath, '--check'], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.match(`${result.stdout}${result.stderr}`, /check: public artifact is current/);
});

test('generator mode parsing is exactly-one and fail-closed for duplicate, mixed, and unknown arguments', () => {
  const invalidArgs = [
    ['--check', '--write'],
    ['--check', '--check'],
    ['--write', '--write'],
    ['--candidate', 'build/candidate-site/service-agent.html', 'extra'],
    ['--check', '--candidate', 'build/candidate-site/service-agent.html'],
    ['--check', '--unknown'],
    ['--write', '--unknown'],
    ['extra', '--candidate', 'build/candidate-site/service-agent.html'],
    ['--unknown'],
    ['--candidate'],
  ];

  for (const args of invalidArgs) {
    const result = runGeneratorWithTemporaryArtifact(readArtifact(), args);
    assert.notEqual(result.status, 0, `must reject: ${args.join(' ')}`);
    assert.match(`${result.stdout}${result.stderr}`, /generator mode|candidate|argument/i, args.join(' '));
  }
});

test('generator check accepts CRLF and CR artifacts without changing generated content', () => {
  const artifact = readArtifact();
  const artifactBefore = fs.readFileSync(artifactPath);
  const normalizedArtifact = artifact.replace(/\r\n?/g, '\n');

  for (const lineEnding of ['\r\n', '\r']) {
    const lineEndingArtifact = normalizedArtifact.replace(/\n/g, lineEnding);
    const result = runGeneratorWithTemporaryArtifact(lineEndingArtifact);
    assert.equal(result.status, 0, `${lineEnding === '\r' ? 'CR' : 'CRLF'}\n${result.stdout}\n${result.stderr}`);
    assert.match(`${result.stdout}${result.stderr}`, /check: public artifact is current/);
  }

  assert.deepEqual(fs.readFileSync(artifactPath), artifactBefore);
});

function trialEngine() {
  const script = readArtifact().match(/<script id="trial-engine">([\s\S]*?)<\/script>/);
  assert.ok(script, 'generated artifact has executable trial logic');
  return require('node:vm').runInNewContext(script[1] + '\ntrialEngine()');
}

test('routing trial separates intent, policy, permission and independent expected route', () => {
  const engine = trialEngine();
  const opts = { source: 'ai', scenario: 'bank', expanded: false, omission: true };
  const run = (policy, changes = {}) => engine.run({ ...opts, policy, ...changes });
  assert.deepEqual(['query','risk','except'].map(key => run(key).passed), [2,4,5]);
  const risk = run('risk',{ expanded: true });
  const miss = run('except',{ expanded: true });
  assert.deepEqual([risk.passed,risk.missed,risk.extra],[5,0,1]);
  assert.deepEqual([miss.passed,miss.missed,miss.extra],[5,1,0]);
  assert.equal(miss.rows[5].route, 'faq');
  assert.equal(miss.rows[5].final, 'human');
  assert.equal(miss.rows[5].caught, true);
  assert.equal(miss.rows[3].final,'deny');
  assert.equal(miss.safe, false);
  const fixedInput = run('except',{ expanded: true, omission: false });
  const fixedRule = run('review',{ expanded: true });
  assert.equal(fixedInput.passed, 6);
  assert.equal(fixedRule.passed, 6);
  assert.equal(fixedInput.recognized, 6);
  assert.equal(fixedRule.recognized, 5);
  assert.equal(run('except',{source:'form'}).passed,5);
  assert.equal(run('except',{expanded:true,source:'keywords'}).rows[5].route,'human');
  // Mutate the consultation, keeping the same ID. The engine must not route from an answer key.
  const raw = { ...engine.samples.bank[1], text:'防盗刷指南在哪里？昨晚这笔扣款我根本没买过东西。' };
  assert.equal(engine.process(raw,{...opts,policy:'review'}).route,'human');
  assert.equal(engine.process(raw,{...opts,policy:'except'}).route,'faq');
  assert.equal(run('review',{scenario:'ecom'}).rows[0].route,'human');
});

test('return eligibility fails closed when evidence is missing', () => {
  const src = readSource();
  assert.equal(src.includes('parseJsonOutput(raw,{eligible:true})'),false);
  assert.ok(src.includes('签收日期') && src.includes('商品状态'));
});
