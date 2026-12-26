// The same deterministic protocol runs in the browser and in the regression tests.
const AsciResearch = (() => {
  'use strict';
  const packet = 'asci-course-reminders-v1';
  const protocol = {
    version: 'V1',
    question: '学习提醒能提高课程实际完播率吗？',
    period: '开课后 30 天',
    outcome: '平台日志中完整看完课程的人数 ÷ 对应组总人数',
    inclusion: '有对照组，两组均有同期实际完播记录',
    measure: '（提醒组完播率 − 对照组完播率）× 100，单位为百分点',
    restriction: '意愿问卷只支持背景描述，缺少日志不等于未测量。'
  };
  const records = [
    { id: 'A1', study: 'A', version: 1, type: 'effect', title: '提醒组与对照组完播记录',
      ref: '研究 A · 表 2', reminder: [80,100], control: [70,100], period: protocol.period },
    { id: 'B1', study: 'B', version: 1, type: 'survey', title: '课程观看意愿调查',
      ref: '研究 B · 第 4 页', note: '两组学员均回答了“是否愿意看完课程”。实际观看日志另见补充报告 B2。', supplement: 'B2' },
    { id: 'C1', study: 'C', version: 1, type: 'context', title: '学习体验访谈',
      ref: '研究 C · 访谈提纲', note: '受访者谈及提醒频率和打扰感。未设置对照组，仅作背景。' }
  ];
  const supplements = [
    { id:'B2', study:'B', version:1, type:'effect', title:'平台完播日志', ref:'研究 B · 附表 1',
      reminder:[60,100], control:[70,100], period:protocol.period },
    { id:'B2', study:'B', version:2, type:'effect', title:'平台完播日志（更正）', ref:'研究 B · 附表 1 更正页',
      note:'原报告的组别标签颠倒，原版已撤回。', reminder:[70,100], control:[60,100], period:protocol.period }
  ];
  // Plan inputs are derived from the selected packet. A supplement is never a new study.
  const keywords = ['提醒','完播','课程','观看'];
  function inspect(allow) {
    const terms = keywords.filter(word=>protocol.question.includes(word));
    const hits = records.filter(r => terms.some(word=>(r.title+(r.note || '')).includes(word)));
    const contexts = hits.filter(r=>r.type==='context');
    const missing = hits.map(r=>r.supplement).filter(id=>id && !hits.some(m=>m.id===id));
    return {
      'data-source-config': {packet,allowSupplement:allow},
      'keyword-extract': terms,
      'db-search': hits.map(label),
      'abstract-screen': {effect:hits.filter(m=>m.type==='effect').map(label),background:contexts.map(label)},
      'fulltext-read': {missing, period:protocol.period, data:hits.map(m=>({ref:label(m),difference:difference(m)}))}
    };
  }
  const steps = ['data-source-config','keyword-extract','db-search','abstract-screen','fulltext-read',
    'quality-assess','contradiction-detect','outline-gen','review-write'];
  const views = ['甲认为有对照组就足以支持原句。', '乙要求核对两组实际完播率及差值方向。'];
  const verdicts = {higher:'两项均观察到提高', opposite:'两项方向相反', uncertain:'目前无法比较'};
  const create = () => ({
    started:false, allow:true, stage:'idle', inserted:false, withdrawn:false, attempts:0,
    inputs:null, independent:null, report:null, discussion:null, events:[], reviewCount:0, drafts:0
  });
  function difference(record) {
    const groups = [record?.reminder, record?.control];
    if (groups.some(g => !g || !Number.isInteger(g[0]) || !Number.isInteger(g[1]) ||
        g[1] < 1 || g[0] < 0 || g[0] > g[1])) return null;
    return Number(((groups[0][0]/groups[0][1] - groups[1][0]/groups[1][1])*100).toFixed(4));
  }
  const signed = n => n === null ? '待补证' : (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + ' 个百分点';
  const current = s => ['review','accepted'].includes(s.stage) ? supplements[Number(s.withdrawn)] : null;
  const label = m => m.id + ' v' + m.version;
  function evidence(s) {
    const b = current(s);
    const materials = s.inputs ? records.filter(m=>s.inputs['db-search'].includes(label(m))) : [...records];
    if (b) materials.push(b);
    const verified = materials.filter(m => m.type === 'effect' && m.period === protocol.period &&
      difference(m) !== null && (m.id !== 'B2' || s.stage === 'accepted'));
    const studies = new Set(materials.map(m=>m.study)).size;
    const eligible = new Set(verified.map(m=>m.study)).size;
    const background = materials.filter(m=>m.type === 'context').length;
    const counts = {materials:materials.length, studies, eligible, pending:studies-eligible-background, background};
    const effects = {A:null,B:null};
    for (const m of verified) effects[m.study] = difference(m);
    const refs = verified.map(label);
    const verdict = effects.B === null ? 'uncertain' : effects.A > 0 && effects.B > 0 ? 'higher' : 'opposite';
    const claims = [
      { id:'A', text:'研究 A 的提醒组与对照组相差 ' + signed(effects.A) + '。', refs:[refs[0]] },
      { id:'comparison', text:effects.B === null
        ? '研究 B 的实际完播记录待补证，仅研究 A 可用于效果分析。'
        : '研究 B 两组相差 ' + signed(effects.B) + '。' + verdicts[verdict] + '。', refs:effects.B === null ? [label(records[1])] : refs },
      { id:'survey', text:'研究 B 调查了完整观看意愿，不能用意愿代替实际完播率。', refs:[label(records[1])] },
      { id:'context', text:'研究 C 讨论提醒频率和打扰感，没有对照组，仅作背景。', refs:[label(records[2])] }
    ];
    return {materials, counts, effects, verdict, claims};
  }
  function makePlan(s) {
    const ids = steps.slice();
    const e = evidence(s);
    const output = {
      ...s.inputs,
      'citation-chase': current(s) ? label(current(s)) : null,
      'quality-assess': {base:s.independent?.quality || null, verifiedB:s.stage==='accepted'},
      'contradiction-detect': s.stage==='accepted' ? e.claims.find(c=>c.id==='comparison') : null,
      'outline-gen':s.independent?.outline || null,
      'review-write':s.report?.version || null
    };
    if (s.inserted) ids.splice(ids.indexOf('fulltext-read')+1,0,'citation-chase');
    return ids.map(id => {
      let runs = s.started ? 1 : 0;
      let status = s.started ? '已完成' : '待执行';
      if (id === 'citation-chase') {
        runs = s.attempts;
        status = current(s) ? '已取得' : s.stage === 'failed' ? '补查失败' : s.stage === 'withdrawn' ? '已撤回' : '待补查';
      } else if (id === 'quality-assess' || id === 'outline-gen') {
        runs = Number(!!s.independent) + s.reviewCount;
        status = s.report ? '已完成' : s.independent ? '基础完成' : '待执行';
      } else if (id === 'contradiction-detect') {
        runs = s.reviewCount;
        status = s.stage === 'accepted' ? '已复核' : s.report ? '缺证保留' : '待核对';
      } else if (id === 'review-write') {
        runs = s.drafts;
        status = s.report?.confirmed ? '已确认' : s.report ? '待确认' : '待生成';
      }
      return {id,status,runs,output:output[id] ?? null};
    });
  }
  function canCompose(s) {
    return !!s.independent && !s.report && ['restricted','declined','accepted','failed','withdrawn'].includes(s.stage);
  }
  const validReason = d => Object.hasOwn(verdicts,d.verdict) && typeof d.reason === 'string' && d.reason.trim().length > 0 && d.reason.length <= 300;
  const correctVerdict = s => difference(current(s)) > 0 ? 'higher' : 'opposite';

  // Invalid or out-of-order commands leave the same instance untouched.
  function advance(prev, action, input = {}) {
    if (!prev.started && action !== 'start') return prev;
    const s = {...prev};
    let data = {};
    switch(action) {
      case 'start':
        if (s.started) return prev;
        s.started = true;
        s.allow = input.allow !== false;
        s.inputs = inspect(s.allow);
        s.stage = s.allow && s.inputs['fulltext-read'].missing.length ? 'offer' : 'restricted';
        data = {allow:s.allow};
        break;
      case 'independent':
        if (s.independent) return prev;
        s.independent = { run:s.events.length+1, A:label(records[0]), C:label(records[2]),
          quality:'A 记录了同期两组的分子和分母，分组方法未说明。', background:records[2].note,
          outline:['研究范围与方法','实际完播率对照','意愿与访谈背景','证据局限'] };
        break;
      case 'insert':
      case 'decline':
        if (!s.allow || s.stage !== 'offer' || s.inserted) return prev;
        s.inserted = action === 'insert';
        s.stage = s.inserted ? 'queued' : 'declined';
        data = {target:records[1].supplement, after:'fulltext-read', reason:s.inserted?'问卷引用了补充日志':'研究者决定只使用现有材料'};
        break;
      case 'receive':
      case 'fail':
        if (!s.allow || !s.inserted || (current(s) && !(action === 'fail' && s.stage === 'accepted'))) return prev;
        s.attempts++;
        if (!current(s)) {
          s.stage = action === 'receive' ? 'review' : 'failed';
          if (action === 'receive') s.report = null;
        }
        data = {attempt:s.attempts, retained:action==='fail' && !!current(s)};
        break;
      case 'withdraw':
        if (!current(s) || s.withdrawn) return prev;
        s.withdrawn = true;
        s.stage = 'withdrawn';
        s.report = null;
        s.discussion = null;
        data = {ref:'B2 v1', reason:'出具方撤回原版，需核对组别标签'};
        break;
      case 'dispute':
        if (s.stage !== 'review' || s.discussion) return prev;
        s.discussion = {reviewer:false, initial:null};
        data = {opinions:views};
        break;
      case 'role':
        if (!s.discussion || typeof input.reviewer !== 'boolean') return prev;
        data = {reviewer:input.reviewer};
        s.discussion = {...s.discussion,...data};
        break;
      case 'initial':
      case 'adjudicate':
        if (!s.discussion?.reviewer || !validReason(input)) return prev;
        data = {verdict:input.verdict, reason:input.reason.trim(), role:'二审员'};
        if (action === 'initial') {
          if (s.discussion.initial) return prev;
          s.discussion = {...s.discussion, initial:data};
          break;
        }
        if (!s.discussion.initial || input.verdict !== correctVerdict(s)) return prev;
        s.discussion = null;
        // A signed review grants the same evidence status as a non-disputed check.
        // fall through
      case 'approve':
        if (s.stage !== 'review' || s.discussion || difference(current(s)) === null) return prev;
        s.stage = 'accepted';
        s.reviewCount++;
        if (action === 'approve') data = {role:'研究者', reason:'已核对组别、30 天观察期和平台完播记录'};
        break;
      case 'undo':
        if (s.stage !== 'accepted') return prev;
        s.stage = 'review';
        s.report = null;
        break;
      case 'compose': {
        if (!canCompose(s)) return prev;
        const {claims} = evidence(s);
        s.report = {version:++s.drafts, confirmed:false, claims,
          text:claims.map(x=>x.text).join('') + '现有材料不足以证明学习提醒普遍有效。'};
        break;
      }
      case 'sign':
        if (!s.report || s.report.confirmed) return prev;
        s.report = {...s.report,confirmed:true};
        break;
      default: return prev;
    }
    const record = current(s);
    const event = {seq:s.events.length+1, action, data, stage:s.stage,
      source:record ? label(record) : null, effectB:evidence(s).effects.B,
      report:s.report?.version || null, confirmed:!!s.report?.confirmed};
    s.events = [...prev.events,event];
    return s;
  }
  function manifest(s) {
    const {counts,effects,materials} = evidence(s);
    const snapshot = {packet, simulated:true, protocol:{...protocol,allowSupplement:s.allow},
      nodes:makePlan(s),counts,effects,materials,independent:s.independent,
      withdrawn:s.withdrawn?[supplements[0]]:[],events:s.events,report:s.report,
      history:s.events.filter(e=>e.action==='compose').map(e=>({
        version:e.report,source:e.source,claims:evidence({stage:e.effectB===null?'restricted':'accepted',withdrawn:e.source==='B2 v2'}).claims
      }))};
    return JSON.parse(JSON.stringify(snapshot));
  }
  function verify(m) {
    if (m?.packet !== packet || !Array.isArray(m.events) || !m.events.length || m.events.length>5000) return false;
    try {
      let state = create();
      for (const event of m.events) {
        const next = advance(state,event.action,event.data);
        if (state === next) return false;
        state = next;
      }
      return JSON.stringify(manifest(state)) === JSON.stringify(m);
    } catch { return false; }
  }
  return {create,advance,evidence,makePlan,canCompose,manifest,verify,difference,signed,current,label,protocol,views,verdicts};
})();
if (typeof module !== 'undefined' && module.exports) module.exports = AsciResearch;
