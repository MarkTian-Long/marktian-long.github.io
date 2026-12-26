const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

global.document = {
  getElementById() {
    return { addEventListener() {} };
  },
  addEventListener() {},
};

const app = require('../tools/esop-extractor/app.js');

const {
  FIXTURE_SCENARIOS,
  SCHEMA_VERSION,
  EVALUATION_VERSION,
  calculateMetrics,
  createRunMeta,
  createDemoResult,
  evaluateFixtureSet,
  evidenceMatch,
  getPdfMeta,
  getEffectiveField,
  recordReview,
  validateCustomEndpoint,
  apiCompletionUrl,
  buildApiRequest,
  sanitizeApiError,
  validateExtractionSchema,
  parseAIResponse,
  inspectLegacyStorage,
  storageKeys,
  collectBadCases,
  runValidation,
  createLatestRunGuard,
  readResponseBodyLimited,
  safeStorageGet,
  safeStorageSet,
  safeStorageRemove,
} = app;

const BASIC_KEYS = [
  'tickerCode', 'industryCat', 'registeredLocation', 'listingBoard', 'securityType',
  'founders', 'listingDate', 'ipoPrice', 'totalSharesAfter', 'totalSharesBefore',
  'ipoMarketCap',
];
const PLAN_KEYS = [
  'adoptionDate', 'planName', 'reservedShares', 'reservedShareRatio', 'shareType',
  'incentiveTool', 'grantedShares', 'grantedShareRatio', 'exercisePrice', 'grantDateFMV',
];
const GRANTEE_KEYS = [
  'name', 'position', 'hireDate', 'grantDate', 'incentiveTool', 'grantedShares',
  'grantedShareRatio', 'vestingSchedule', 'holdingPlatform', 'cashComp',
];

function field(value = null, confidence = 'low', source = '') {
  return { value, confidence, source };
}

function minimalResult() {
  const makeSection = (keys) => Object.fromEntries(
    keys.map((key) => [key, field()]),
  );
  return {
    companyBasic: makeSection(BASIC_KEYS),
    esopPlan: makeSection(PLAN_KEYS),
    grantees: [makeSection(GRANTEE_KEYS)],
  };
}

function assertFunction(value, name) {
  assert.equal(typeof value, 'function', `${name} should be exported by app.js`);
}

test('metrics label model high-confidence share as a proxy, not extraction accuracy', () => {
  assertFunction(calculateMetrics, 'calculateMetrics');
  const result = minimalResult();
  result.companyBasic.tickerCode = field('01234', 'high', '股票代码：01234');
  const metrics = calculateMetrics(result, '股票代码：01234');

  assert.equal(metrics.modelHighConfidenceShare.kind, 'proxy');
  assert.match(metrics.modelHighConfidenceShare.label, /自报|proxy/i);
  assert.equal(metrics.accuracyTarget.kind, 'target');
  assert.equal(metrics.accuracyTarget.status, 'not-measured');
  assert.equal(metrics.accuracyTarget.value, '≥95%');
});

test('manual correction changes only the effective value and keeps original value and confidence', () => {
  assertFunction(recordReview, 'recordReview');
  assertFunction(getEffectiveField, 'getEffectiveField');
  const result = minimalResult();
  result.companyBasic.tickerCode = field('01234', 'medium', '股票代码：01234');
  result.reviews = {};

  recordReview(result, 'companyBasic.tickerCode', {
    status: 'corrected',
    correctedValue: '05678',
    errorTypes: ['value_wrong'],
    rootCause: 'value_wrong',
    repairTarget: 'prompt',
    regression: 'not-run',
  });

  const original = result.companyBasic.tickerCode;
  const effective = getEffectiveField(result, 'companyBasic.tickerCode');
  assert.equal(original.value, '01234');
  assert.equal(original.confidence, 'medium');
  assert.equal(effective.value, '05678');
  assert.equal(effective.confidence, 'medium');
  assert.equal(result.reviews['companyBasic.tickerCode'].status, 'corrected');
});

test('evidence matching distinguishes exact, partial, and missing source claims', () => {
  assertFunction(evidenceMatch, 'evidenceMatch');
  assert.equal(
    evidenceMatch('全球发售 | 发行价定为每股港币18.88元', '本次全球发售发行价定为每股港币18.88元。'),
    'exact',
  );
  assert.equal(
    evidenceMatch('定价章节 | 港币18.88元/股', '本次全球发售发行价定为每股港币18.88元。'),
    'partial',
  );
  assert.equal(evidenceMatch('', '有输入但没有来源'), 'missing');
  assert.equal(evidenceMatch('未在提供的文本中找到相关内容', '有输入'), 'missing');
});

test('evidence partial requires explainable anchors instead of arbitrary short overlap', () => {
  assert.equal(evidenceMatch('港币18.88元/股', '本次全球发售发行价定为每股港币18.88元。'), 'partial');
  assert.equal(evidenceMatch('市场情况', '市场风险与竞争格局'), 'missing');
  assert.equal(evidenceMatch('董事会于2024年采纳计划', '董事会于2024年讨论市场'), 'missing');
});

test('standard fixture paraphrases remain locatable without weakening short-overlap rejection', () => {
  const standard = FIXTURE_SCENARIOS.find((scenario) => scenario.id === 'standard');
  const missing = app.getFieldEntries(standard.result)
    .filter((entry) => entry.field.value !== null && evidenceMatch(entry.field.source, standard.inputText) === 'missing')
    .map((entry) => entry.path);
  assert.deepEqual(missing, []);
});

test('sensitive ESOP page does not load remote analytics code', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'tools', 'esop-extractor', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /analytics\.js|googletagmanager|Google Tag Manager/i);
});

test('PDF metadata never invents a page count and keeps only file identity and size', () => {
  assertFunction(getPdfMeta, 'getPdfMeta');
  const meta = getPdfMeta({ name: 'plan.pdf', size: 123456, type: 'application/pdf' });
  assert.deepEqual(meta, { name: 'plan.pdf', size: 123456, type: 'application/pdf' });
  assert.equal('pageCount' in meta, false);
});

test('default mode exposes exactly three named fixtures and each run records provenance metadata', () => {
  assertFunction(createDemoResult, 'createDemoResult');
  assert.deepEqual(
    FIXTURE_SCENARIOS.map((scenario) => scenario.id),
    ['standard', 'missing-ambiguous', 'logical-conflict'],
  );
  const result = createDemoResult('logical-conflict', {
    runId: 'run-test-001',
    startedAt: '2026-08-30T00:00:00.000Z',
    completedAt: '2026-08-30T00:00:01.000Z',
  });
  assert.deepEqual(result.runMeta, {
    runId: 'run-test-001',
    mode: 'demo',
    scenarioId: 'logical-conflict',
    promptVersion: app.PROMPT_VERSION,
    schemaVersion: SCHEMA_VERSION,
    startedAt: '2026-08-30T00:00:00.000Z',
    completedAt: '2026-08-30T00:00:01.000Z',
  });
  assert.equal(result.inputText, undefined);
  assert.equal(result.evaluation.kind, 'offline-measured');
});

test('synthetic evaluation reports sample range, version, date, exact match, completeness, and evidence coverage', () => {
  assertFunction(evaluateFixtureSet, 'evaluateFixtureSet');
  const evaluation = evaluateFixtureSet();
  assert.equal(evaluation.kind, 'offline-measured');
  assert.equal(evaluation.sampleCount, 3);
  assert.equal(evaluation.sampleRange, '3 个合成夹具');
  assert.equal(evaluation.version, EVALUATION_VERSION);
  assert.match(evaluation.measuredOn, /^2026-08-30$/);
  assert.equal(evaluation.sampleExactMatch.value, '67%');
  assert.equal(evaluation.fieldCompleteness.value, '100%');
  assert.equal(evaluation.fieldExactMatch.value, '99%');
  assert.ok(evaluation.sampleExactMatch.denominator > 0);
  assert.ok(evaluation.fieldCompleteness.denominator > 0);
  assert.ok(evaluation.locatableEvidenceCoverage.denominator > 0);
});

test('legacy storage inspection is read-only and new result persistence is absent', () => {
  assertFunction(inspectLegacyStorage, 'inspectLegacyStorage');
  const storage = makeStorage({
    qiuzhi_esop_last_result: '{"old":true}',
    qiuzhi_esop_apikey: 'secret-key',
    qiuzhi_esop_endpoint: 'https://private.example',
    qiuzhi_esop_model: 'private-model',
  });
  const before = storage.snapshot();
  const inspection = inspectLegacyStorage(storage);
  assert.deepEqual(storage.snapshot(), before);
  assert.deepEqual(inspection.resultKeys, ['qiuzhi_esop_last_result']);
  assert.deepEqual(inspection.sensitiveKeys.sort(), [
    'qiuzhi_esop_apikey',
    'qiuzhi_esop_endpoint',
    'qiuzhi_esop_model',
  ]);
  assert.equal(app.persistResultToStorage, undefined);
});

test('storage key audit can enumerate local and session storage without reading values', () => {
  assertFunction(storageKeys, 'storageKeys');
  const local = makeStorage({ qiuzhi_esop_apimode: 'default' });
  const session = makeStorage({ temporary: 'ok' });
  assert.deepEqual(storageKeys(local), ['qiuzhi_esop_apimode']);
  assert.deepEqual(storageKeys(session), ['temporary']);
});

test('custom endpoints allow HTTPS and explicit loopback HTTP, but reject credentials, illegal protocols, and malformed URLs', () => {
  assertFunction(validateCustomEndpoint, 'validateCustomEndpoint');
  assert.equal(validateCustomEndpoint('https://api.example.com').ok, true);
  assert.equal(validateCustomEndpoint('http://localhost:8787').ok, true);
  assert.equal(validateCustomEndpoint('http://127.0.0.1:8787').ok, true);
  assert.equal(validateCustomEndpoint('http://[::1]:8787').ok, true);
  assert.equal(validateCustomEndpoint('https://user:pass@api.example.com').ok, false);
  assert.equal(validateCustomEndpoint('http://api.example.com').ok, false);
  assert.equal(validateCustomEndpoint('file:///C:/secret.txt').ok, false);
  assert.equal(validateCustomEndpoint('not a url').ok, false);
  assert.equal(apiCompletionUrl('https://api.example.com/v1'), 'https://api.example.com/v1/chat/completions');
  assert.equal(apiCompletionUrl('https://api.example.com/v1/chat/completions'), 'https://api.example.com/v1/chat/completions');
});

test('custom API authorization is sent only after the user confirms the exact origin', () => {
  assertFunction(buildApiRequest, 'buildApiRequest');
  assert.throws(
    () => buildApiRequest({
      endpoint: 'https://api.example.com',
      apiKey: 'secret-key',
      model: 'model-a',
      userPrompt: 'private input',
      confirmedOrigin: '',
    }),
    /origin|确认/i,
  );

  const request = buildApiRequest({
    endpoint: 'https://api.example.com/v1',
    apiKey: 'secret-key',
    model: 'model-a',
    userPrompt: 'private input',
    confirmedOrigin: 'https://api.example.com',
  });
  assert.equal(new URL(request.url).origin, 'https://api.example.com');
  assert.equal(request.options.headers.Authorization, 'Bearer secret-key');
  assert.equal(request.options.redirect, 'error');
  assert.match(request.options.body, /model-a/);
  assert.equal(
    apiCompletionUrl('https://api.example.com/v1/chat/completions?api-version=2026-01'),
    'https://api.example.com/v1/chat/completions?api-version=2026-01',
  );
  assert.throws(
    () => buildApiRequest({
      endpoint: 'https://api.example.com/changed',
      apiKey: 'secret-key',
      model: 'model-a',
      userPrompt: 'private input',
      confirmedOrigin: 'https://old.example.com',
    }),
    /origin|确认/i,
  );
});

test('API errors are actionable but do not echo keys, endpoints, input, or model output', () => {
  assertFunction(sanitizeApiError, 'sanitizeApiError');
  const secret = 'secret-key-123';
  const endpoint = 'https://api.example.com/private';
  const input = '董事会于二零二四年采纳计划';
  const message = sanitizeApiError(new Error(`fetch failed for ${endpoint} using ${secret}: ${input}`));
  assert.match(message, /重试|配置|网络|确认/);
  for (const secretValue of [secret, endpoint, input]) assert.equal(message.includes(secretValue), false);
});

test('custom model output with missing schema fields produces a specific validation error', () => {
  assertFunction(validateExtractionSchema, 'validateExtractionSchema');
  const result = minimalResult();
  delete result.esopPlan.exercisePrice;
  const validation = validateExtractionSchema(result);
  assert.equal(validation.ok, false);
  assert.ok(validation.errors.some((error) => error.includes('esopPlan.exercisePrice')));

  const malformedGrantee = minimalResult();
  malformedGrantee.grantees[0].name.source = { unexpected: true };
  const granteeValidation = validateExtractionSchema(malformedGrantee);
  assert.equal(granteeValidation.ok, false);
  assert.ok(granteeValidation.errors.some((error) => error.includes('grantees[0].name.source')));

  malformedGrantee.grantees = Array.from({ length: 101 }, () => minimalResult().grantees[0]);
  const oversizedValidation = validateExtractionSchema(malformedGrantee);
  assert.equal(oversizedValidation.ok, false);
  assert.ok(oversizedValidation.errors.some((error) => error.includes('最多允许')));

  const nestedValue = minimalResult();
  nestedValue.companyBasic.tickerCode.value = { injected: 'instruction' };
  const nestedValidation = validateExtractionSchema(nestedValue);
  assert.equal(nestedValidation.ok, false);
  assert.ok(nestedValidation.errors.some((error) => error.includes('tickerCode.value')));

  const longValue = minimalResult();
  longValue.companyBasic.tickerCode.value = 'x'.repeat(501);
  assert.equal(validateExtractionSchema(longValue).ok, false);

  const largeArray = minimalResult();
  largeArray.companyBasic.founders.value = Array.from({ length: 51 }, () => 'x');
  assert.equal(validateExtractionSchema(largeArray).ok, false);
});

test('custom model parser accepts direct and fenced OpenAI-style JSON, with a sanitized schema error', () => {
  assertFunction(parseAIResponse, 'parseAIResponse');
  const payload = JSON.stringify({ choices: [{ message: { content: `\`\`\`JSON\n${JSON.stringify(FIXTURE_SCENARIOS[0].result)}\n\`\`\`` } }] });
  const parsed = parseAIResponse(payload);
  assert.equal(parsed.companyBasic.tickerCode.value, '01234');
  assert.throws(() => parseAIResponse(JSON.stringify({ companyBasic: {} })), (error) => {
    assert.equal(error.code, 'SCHEMA_INVALID');
    assert.match(sanitizeApiError(error), /schema/);
    return true;
  });
});

test('bad case exports preserve root cause, repair target, versions, regression result, and original confidence', () => {
  assertFunction(recordReview, 'recordReview');
  assertFunction(collectBadCases, 'collectBadCases');
  const result = minimalResult();
  result.companyBasic.tickerCode = field('01234', 'high', '股票代码：01234');
  result.reviews = {};
  recordReview(result, 'companyBasic.tickerCode', {
    status: 'unresolved',
    correctedValue: null,
    errorTypes: ['overconfident'],
    rootCause: 'overconfident',
    repairTarget: 'schema',
    regression: 'failed',
    note: '需要增加证据约束',
  });
  const cases = collectBadCases(result);
  assert.equal(cases.length, 1);
  assert.equal(cases[0].originalConfidence, 'high');
  assert.equal(cases[0].rootCause, 'overconfident');
  assert.equal(cases[0].repairTarget, 'schema');
  assert.equal(cases[0].promptVersion, app.PROMPT_VERSION);
  assert.equal(cases[0].schemaVersion, SCHEMA_VERSION);
  assert.equal(cases[0].regression, 'failed');

  const accepted = minimalResult();
  accepted.reviews = {};
  recordReview(accepted, 'companyBasic.tickerCode', { status: 'accepted', errorTypes: ['not-a-valid-type'] });
  assert.deepEqual(accepted.reviews['companyBasic.tickerCode'].errorTypes, []);
  assert.deepEqual(collectBadCases(accepted), []);
});

test('logical conflict fixture produces rule anomalies without changing the extracted fields', () => {
  assertFunction(createDemoResult, 'createDemoResult');
  assertFunction(runValidation, 'runValidation');
  const result = createDemoResult('logical-conflict', {
    runId: 'run-test-002',
    startedAt: '2026-08-30T00:00:00.000Z',
    completedAt: '2026-08-30T00:00:01.000Z',
  });
  const original = result.esopPlan.reservedShares.value;
  const warnings = runValidation(result);
  assert.deepEqual(Object.keys(warnings).sort(), [
    'esopPlan.exercisePrice',
    'esopPlan.grantedShares',
    'grantees[0].grantDate',
  ].sort());
  assert.match(warnings['esopPlan.grantedShares'], /超过/);
  assert.match(warnings['esopPlan.exercisePrice'], /低于/);
  assert.match(warnings['grantees[0].grantDate'], /日期倒置/);
  assert.equal(result.esopPlan.reservedShares.value, original);
});

test('synthetic evaluation uses an independent gold object when a result is mutated', () => {
  const scenarios = JSON.parse(JSON.stringify(FIXTURE_SCENARIOS));
  scenarios[0].result.companyBasic.tickerCode.value = 'wrong';
  const evaluation = evaluateFixtureSet(scenarios);
  assert.equal(evaluation.sampleExactMatch.value, '33%');
  assert.equal(FIXTURE_SCENARIOS[0].gold.companyBasic.tickerCode.value, '01234');
});

test('offline field evaluation includes gold-null fields and penalizes injected values', () => {
  const gold = minimalResult();
  const correct = minimalResult();
  const injected = minimalResult();
  injected.companyBasic.tickerCode = field('hallucinated', 'high', '虚构来源');
  const correctEvaluation = evaluateFixtureSet([{ id: 'null-case', inputText: '', gold, result: correct }]);
  const injectedEvaluation = evaluateFixtureSet([{ id: 'null-case', inputText: '', gold, result: injected }]);
  assert.ok(correctEvaluation.fieldExactMatch.denominator > 0);
  assert.equal(correctEvaluation.fieldExactMatch.numerator, correctEvaluation.fieldExactMatch.denominator);
  assert.ok(injectedEvaluation.fieldExactMatch.numerator < correctEvaluation.fieldExactMatch.numerator);
  assert.ok(injectedEvaluation.fieldExactMatch.denominator === correctEvaluation.fieldExactMatch.denominator);
});

test('request generation aborts and invalidates stale runs', () => {
  assertFunction(createLatestRunGuard, 'createLatestRunGuard');
  const guard = createLatestRunGuard();
  const first = guard.begin();
  const second = guard.begin();
  assert.equal(first.signal.aborted, true);
  assert.equal(guard.isCurrent(first.token), false);
  assert.equal(guard.isCurrent(second.token), true);
  guard.invalidate();
  assert.equal(second.signal.aborted, true);
  assert.equal(guard.isCurrent(second.token), false);
});

test('limited response reader cancels a stream before retaining an oversized body', async () => {
  assertFunction(readResponseBodyLimited, 'readResponseBodyLimited');
  const encoder = new TextEncoder();
  const chunks = [encoder.encode('1234'), encoder.encode('5678')];
  let cancelled = false;
  let index = 0;
  const response = {
    body: {
      getReader() {
        return {
          async read() {
            if (index >= chunks.length) return { done: true, value: undefined };
            return { done: false, value: chunks[index++] };
          },
          async cancel() { cancelled = true; },
          releaseLock() {},
        };
      },
    },
  };
  await assert.rejects(readResponseBodyLimited(response, 6), (error) => error.code === 'RESPONSE_TOO_LARGE');
  assert.equal(cancelled, true);
});

test('storage wrappers absorb SecurityError without blocking the page', () => {
  assertFunction(safeStorageGet, 'safeStorageGet');
  assertFunction(safeStorageSet, 'safeStorageSet');
  assertFunction(safeStorageRemove, 'safeStorageRemove');
  const blocked = {
    getItem() { throw Object.assign(new Error('blocked'), { name: 'SecurityError' }); },
    setItem() { throw Object.assign(new Error('blocked'), { name: 'SecurityError' }); },
    removeItem() { throw Object.assign(new Error('blocked'), { name: 'SecurityError' }); },
  };
  assert.equal(safeStorageGet(blocked, 'key'), null);
  assert.equal(safeStorageSet(blocked, 'key', 'value'), false);
  assert.equal(safeStorageRemove(blocked, 'key'), false);
});

test('depth evaluation artifacts are independent versioned JSON with review and fixture metadata', () => {
  const dataDir = path.join(__dirname, '..', 'tools', 'esop-extractor', 'data');
  const inputs = JSON.parse(fs.readFileSync(path.join(dataDir, 'depth-inputs.json'), 'utf8'));
  const gold = JSON.parse(fs.readFileSync(path.join(dataDir, 'depth-gold.json'), 'utf8'));
  const candidates = JSON.parse(fs.readFileSync(path.join(dataDir, 'depth-candidate-predictions.json'), 'utf8'));
  const metadata = JSON.parse(fs.readFileSync(path.join(dataDir, 'depth-evaluation-meta.json'), 'utf8'));
  assert.equal(inputs.artifactVersion, app.ARTIFACT_VERSION);
  assert.equal(gold.artifactVersion, app.ARTIFACT_VERSION);
  assert.equal(candidates.artifactVersion, app.ARTIFACT_VERSION);
  assert.equal(metadata.reviewer, 'qiuzhi-esop-depth-review');
  assert.equal(metadata.evaluationScriptVersion, app.EVALUATION_SCRIPT_VERSION);
  assert.match(metadata.measuredOn, /^2026-08-30$/);
  assert.deepEqual(metadata.fixtureIds, ['standard', 'missing-ambiguous', 'logical-conflict']);
  for (const entry of metadata.fixtures) {
    assert.match(entry.inputSha256, /^[a-f0-9]{64}$/);
    assert.match(entry.goldSha256, /^[a-f0-9]{64}$/);
    assert.match(entry.candidateSha256, /^[a-f0-9]{64}$/);
  }
  assert.deepEqual(inputs.fixtures.map((item) => item.id), metadata.fixtureIds);
  assert.deepEqual(gold.fixtures.map((item) => item.id), metadata.fixtureIds);
  assert.deepEqual(candidates.fixtures.map((item) => item.id), metadata.fixtureIds);
  const hash = (value) => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
  for (let index = 0; index < metadata.fixtureIds.length; index += 1) {
    assert.equal(metadata.fixtures[index].inputSha256, hash(inputs.fixtures[index]));
    assert.equal(metadata.fixtures[index].goldSha256, hash(gold.fixtures[index]));
    assert.equal(metadata.fixtures[index].candidateSha256, hash(candidates.fixtures[index]));
  }
  gold.fixtures[0].result.companyBasic.tickerCode.value = 'mutated-in-test';
  assert.equal(FIXTURE_SCENARIOS[0].gold.companyBasic.tickerCode.value, '01234');
});

test('API error sanitization retains actionable categories and is idempotent', () => {
  const categories = [
    [Object.assign(new Error('Failed to fetch'), { name: 'TypeError' }), /网络|CORS/],
    [Object.assign(new Error('unauthorized'), { status: 401 }), /401|身份|Key/],
    [Object.assign(new Error('too many'), { status: 429 }), /429|频繁|额度/],
    [Object.assign(new Error('server'), { status: 503 }), /503|服务/],
    [Object.assign(new Error('timeout'), { name: 'AbortError' }), /超时/],
  ];
  for (const [error, expected] of categories) assert.match(sanitizeApiError(error), expected);
  const safe = sanitizeApiError(Object.assign(new Error('response schema invalid'), { code: 'SCHEMA_INVALID' }));
  assert.equal(sanitizeApiError(Object.assign(new Error(safe), { isSanitized: true })), safe);
});

test('ESOP page exposes keyboard and dialog semantics in its source markup', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'tools', 'esop-extractor', 'index.html'), 'utf8');
  assert.match(html, /id="pdfDropZone"[^>]*(?:tabindex="0"|type="button")/s);
  assert.match(html, /role="tablist"/);
  assert.match(html, /role="tab"[^>]*aria-selected=/s);
  assert.match(html, /role="dialog"[^>]*aria-modal="true"/s);
  assert.match(html, /aria-labelledby="modalTitle"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /Bearer Key.*origin|origin.*Bearer Key/i);
});

test('date rule points to the grantee that actually violates the plan date', () => {
  const result = minimalResult();
  result.esopPlan.adoptionDate = field('2024-01-01', 'high', '采纳日');
  result.grantees.push(minimalResult().grantees[0]);
  result.grantees[1].grantDate = field('2023-12-31', 'high', '授予日');
  const warnings = runValidation(result);
  assert.equal(warnings['grantees[0].grantDate'], undefined);
  assert.match(warnings['grantees[1].grantDate'], /日期倒置/);
});

function makeStorage(values) {
  const data = new Map(Object.entries(values));
  return {
    get length() { return data.size; },
    key(index) { return [...data.keys()][index] || null; },
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
    snapshot() { return Object.fromEntries(data.entries()); },
  };
}

test('current checks follow corrections in either direction and preserve the original error', () => {
  const result = minimalResult();
  result.esopPlan.reservedShares = field('40,000,000股', 'high', '预留40,000,000股');
  result.esopPlan.grantedShares = field('60,000,000股', 'high', '已授60,000,000股');
  const path = 'esopPlan.reservedShares';
  const correct = correctedValue => recordReview(result, path, { status: 'corrected', correctedValue, errorTypes: ['value_wrong'] });
  assert.ok(runValidation(result)['esopPlan.grantedShares']);
  correct('8,000万股');
  assert.equal(runValidation(result)['esopPlan.grantedShares'], undefined);
  assert.ok(result.originalWarnings['esopPlan.grantedShares']);
  correct('5,000万股');
  assert.ok(runValidation(result)['esopPlan.grantedShares']);
  assert.equal(result.reviewHistory.length, 2);
  assert.equal(result.esopPlan.reservedShares.value, '40,000,000股');
  result.esopPlan.grantedShares.value = '60,000,000份';
  assert.match(runValidation(result)['esopPlan.grantedShares'], /不能直接|无法直接/);
  assert.equal(app.shareCount('60,000,000份'), null);
  assert.equal(app.shareCount('8.5亿股'), 850000000);
  assert.equal(app.shareCount('约8.5亿股或10亿股'), null);
});

test('conflicting money claim never becomes source text and correction clears only that issue', () => {
  const result = createDemoResult('logical-conflict');
  const text = FIXTURE_SCENARIOS[2].inputText;
  const key = 'companyBasic.ipoMarketCap';
  assert.match(runValidation(result, text)[key] || '', /不一致/);
  assert.match(app.locateEvidence(result, key, text), /170亿元/);
  recordReview(result, key, { status: 'corrected', correctedValue: '约人民币170亿元', errorTypes: ['value_wrong'] });
  assert.equal(runValidation(result, text)[key], undefined);
  assert.match(result.companyBasic.ipoMarketCap.source, /173亿元/);
  assert.ok(runValidation(result, text)['grantees[0].grantDate']);
});

test('a correction must be supported by its own field, not a value elsewhere in the document', () => {
  for (const [id, key, other] of [
    ['logical-conflict', 'esopPlan.exercisePrice', '18.88元'],
    ['standard', 'esopPlan.grantedShares', '20,000,000份'],
    ['standard', 'grantees[0].name', '李明'],
    ['standard', 'grantees[0].name', '张'],
    ['standard', 'esopPlan.grantedShares', '0,000,000份'],
  ]) {
    const result = createDemoResult(id);
    const input = FIXTURE_SCENARIOS.find(s => s.id === id).inputText;
    assert.ok(input.includes(other));
    recordReview(result, key, {status:'corrected', correctedValue:other});
    assert.match(runValidation(result, input)[key] || '', /字段|依据/, key + ': ' + other);
  }
  const result = createDemoResult('standard');
  const input = FIXTURE_SCENARIOS.find(s => s.id === 'standard').inputText;
  recordReview(result, 'esopPlan.grantedShares', {status:'corrected', correctedValue:'60000000份'});
  recordReview(result, 'grantees[0].name', {status:'corrected', correctedValue:'张伟'});
  assert.equal(runValidation(result, input)['esopPlan.grantedShares'], undefined);
  assert.equal(runValidation(result, input)['grantees[0].name'], undefined);
});

test('benchmark depends on verified effective fields, proof, project rule and company scope', () => {
  assert.equal(typeof app.createBatch, 'function');
  const batch = app.createBatch();
  const [a, b] = batch.rows;
  const current = () => app.compareBatch(batch);
  const key = 'esopPlan.reservedShares';
  assert.equal(current().lead, null);
  assert.equal(current().values[1], 9);
  assert.ok(a.originalWarnings[key]);
  recordReview(a, key, { status: 'corrected', correctedValue: '8,000万股', errorTypes: ['value_wrong'] });
  assert.equal(current().lead, null);
  assert.equal(current().estimate, 8);
  batch.confirmed = true;
  assert.deepEqual(current().values, [8, 9]);
  assert.equal(current().lead, 1);
  batch.directOnly = true;
  assert.equal(current().lead, null);
  batch.directOnly = false;
  recordReview(a, 'grantees[0].cashComp', { status: 'unresolved' });
  assert.equal(current().lead, 1);
  recordReview(a, 'companyBasic.totalSharesAfter', { status: 'corrected', correctedValue: '8.5亿股' });
  assert.equal(current().lead, null);
  assert.equal(current().estimate.toFixed(2), '9.41');
  batch.amendment = true;
  assert.equal(current().lead, 0);
  assert.equal(current().gap.toFixed(2), '0.41');
  batch.amendment = false;
  assert.equal(current().lead, null);
  assert.equal(app.getEffectiveField(b, 'companyBasic.totalSharesAfter').value, '500,000,000股');
  assert.equal(app.createBatch().confirmed, false);
  recordReview(a, 'companyBasic.totalSharesAfter', { status: 'corrected', correctedValue: '0股' });
  assert.equal(current().estimate, null);
  recordReview(b, 'esopPlan.reservedShareRatio', { status: 'corrected', correctedValue: '12%' });
  assert.deepEqual(current().values, [null, null]);
  assert.equal(evaluateFixtureSet().fieldExactMatch.numerator, 122);
});
