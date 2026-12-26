// Browser shell for the course review. The custom pipeline keeps its own state.
(() => {
  'use strict';
  const root = document.getElementById('courseWorkspace');
  const R = AsciResearch;
  const esc = escHtml;
  let state = R.create();
  let view = 'home';
  let allow = true;
  let tips = true;
  let resetRequested = false;
  let notice = '';
  const actions = {
    start:'锁定研究协议，核对初始材料', insert:'追加 B 的引文追踪', decline:'保留缺口，不追加追踪',
    independent:'完成 A 评估、C 背景整理和基础大纲', receive:'取得 B2，等待复核', fail:'补查失败',
    withdraw:'撤回 B2 v1，停止使用相关比较', dispute:'撰稿人提请二审', role:'切换演示角色',
    initial:'记录二审初判', adjudicate:'二审签收', approve:'核实 B 的组别与分母', undo:'撤销 B 的确认',
    compose:'生成综述草稿', sign:'确认本版综述'
  };
  const icons = {
    logo:'M3 8 12 3l9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',
    arrow:'M4 12h16m-6-6 6 6-6 6',
    file:'M6 3h8l5 5v13H5V3h1 M13 3v6h6M8 13h8M8 17h5',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
    settings:'M3 7h6m4 0h8M3 17h10m4 0h4M13 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    reset:'M3 5v6h6 M4 10a8 8 0 1 1 1 7',
    check:'M4 12l5 5L20 6', down:'M5 9l7 7 7-7',
    export:'M12 3v12 M7 10l5 5 5-5M4 15v5h16v-5'
  };
  const icon = key => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
  const button = (act, text, style='outline', extra='') =>
    `<button type="button" data-act="${act}" class="rs-btn ${style}" ${extra}>${text}</button>`;
  const primary = (a, t, extra='') => button(a,t+icon('arrow'),'primary',extra);
  const fold = (title,body,open=false) => `<details ${open?'open':''}><summary>${title}${icon('down')}</summary><div class="detail">${body}</div></details>`;
  const strip = (title,body) => `<div class="rs-note"><strong>${title}</strong><p>${body}</p></div>`;
  const heading = (tag,title) => `<div class="eyebrow">${tag}</div><h1 tabindex="-1">${title}</h1>`;
  const article = '<a class="post-link" href="../blog/posts/multi-agent-work-organization.html#section-5" target="_blank" rel="noopener">研究计划变了，为什么不必重做所有工作？ ↗</a>';
  const scopeName = () => allow ? '允许追踪同一研究的补充报告' : '仅使用现有材料';
  const protocolDetails = () => fold('查看完整研究协议 · V1',`
    <p>研究对象为在线课程学员，比较学习提醒组和无提醒对照组。</p>
    <p>${R.protocol.period}，${R.protocol.outcome}。${R.protocol.measure}。</p>
    <p>${R.protocol.restriction}不合并不同研究的观察差值。资料范围为「${scopeName()}」。</p>`);

  function header() {
    const items = [['home','研究设计'],['run','任务执行'],['result','研究成果']];
    return `<header class="rs-head"><div class="rs-bar">
      <div class="rs-brand">${icon('logo')}<b>ASCI</b><span>科研任务执行系统</span></div>
      <nav aria-label="研究工作区">${items.map(([id,name],index) => {
        const active = view === id || (id === 'home' && view === 'plan');
        const disabled = (index === 1 && !state.started) || (index === 2 && !state.report);
        return button(id,name,'tab',active?'aria-current="page"':disabled?'disabled':'');
      }).join('')}</nav>
      <div class="rs-tools">${button('custom',icon('settings')+'自定义流程','link')}
      ${button('reset',icon('reset')+'<span>重置</span>','link','aria-label="重置案例"')}</div>
    </div></header>${resetRequested?`<div class="reset-prompt">清空本次演练并恢复初始材料？${button('reset-ok','确认重置')}${button('cancel','取消','link')}</div>`:''}`;
  }
  const ratio = pair => pair[0]+'/'+pair[1];
  function materialText(m) {
    return m.reminder ? `${m.period}，提醒组 ${ratio(m.reminder)}，对照组 ${ratio(m.control)} 完播。${m.note || ''}` : m.note;
  }
  function sources(materials) {
    return materials.map(m=>fold(`<span><b>${R.label(m)}</b> · ${m.title}</span>`,`
      <strong>${m.ref}</strong><p>${materialText(m)}</p>`)).join('');
  }
  function cover() {
    return `<aside class="packet">
      <div class="packet-label"><span>案例资料</span><span>内置 · 3 份</span></div>
      <div class="paper-stack" aria-hidden="true">
        <div class="paper sheet-c"><b>C</b><i></i><i></i><i></i><i></i></div>
        <div class="paper sheet-b"><b>B</b><i></i><i></i><i></i><i></i></div>
        <div class="paper sheet-a"><b>A</b><em>课程完播记录</em><i></i><i></i>
          <svg viewBox="0 0 140 55" fill="none"><path d="M1 1v52h137M1 27h137" stroke="#d4d6d7"/>
          <path d="M1 44l26-13 25 5 31-23 23 3 30-14" stroke="currentColor" stroke-width="2.6"/>
          <path d="M1 47l26-5 25-12 31 6 23-11 30 3" stroke="var(--clay)" stroke-width="2.6"/></svg>
        </div>
      </div>
      <div class="files">${sources(R.evidence(state).materials)}</div>
      <p class="caption">展开可读材料节选。补充报告须在任务中追踪。</p>
    </aside>`;
  }
  function home() {
    const option = (key,title,subtitle) => `<label class="choice">
      <input type="radio" name="scope" value="${key}" ${(key==='track')===allow?'checked':''}>
      <span><strong>${title}</strong><small>${subtitle}</small></span></label>`;
    return `<div class="intro"><section>
      ${heading('文献综述　/　虚构研究 · 本地实算','这份综述，你准备怎样完成？')}
      <div class="question"><h2>${R.protocol.question}</h2>
      <p>只有设置对照组并记录实际完播率的研究，才能进入效果比较。</p></div>
      <fieldset><legend>本次研究的资料范围</legend>
      ${option('local','仅使用现有材料','不追加检索，在综述中标出缺口。')}
      ${option('track','允许追踪同一研究的补充报告','发现缺口时，由你决定是否补查。')}</fieldset>
      <div class="rs-row">${primary('plan','查看执行计划','data-demo-start')}<span>9 个基础节点</span></div>
      <p class="caption">资料检索与 AI 建议为模拟，完播率差值由浏览器计算。</p>
      ${protocolDetails()}
      </section>${cover()}</div>`;
  }
  const purpose = {
    'data-source-config':'限定研究资料范围与补查权限',
    'keyword-extract':'学习提醒、对照组、实际完播率',
    'db-search':'从内置资料定位 A、B、C 三项研究',
    'abstract-screen':'区分实际行为、观看意愿和背景访谈',
    'fulltext-read':'核对组别、观察期和补充报告线索',
    'citation-chase':'仅追踪 B 引用的附表，复用已有结果',
    'quality-assess':'核查两组分子、分母与设计局限',
    'contradiction-detect':'比较观察差值，检查方向与证据冲突',
    'outline-gen':'保留已整理的研究方法和背景',
    'review-write':'按当前有效证据形成可复核的综述'
  };
  function nodeDescription(n) {
    if (!state.started) return purpose[n.id];
    const o=n.output;
    switch (n.id) {
      case 'data-source-config': return scopeName();
      case 'keyword-extract': return '匹配问题中的词 · ' + o.join('、');
      case 'db-search': return '在固定资料包命中 ' + o.join('、');
      case 'abstract-screen': return '效果记录 ' + o.effect.join('、') + '，背景 ' + o.background.join('、');
      case 'fulltext-read': return o.period + ' · 首轮缺少附表 ' + o.missing.join('、');
      case 'citation-chase': return '累计执行 ' + n.runs + ' 次，' + (o ? '当前材料 '+o : '暂无可用附表');
      case 'quality-assess': return o.base || purpose[n.id];
      case 'contradiction-detect': return o?.text || purpose[n.id];
      case 'outline-gen': return o ? o.join(' / ') : purpose[n.id];
      case 'review-write': return o ? '当前综述 V'+o : purpose[n.id];
    }
  }
  function timeline(compact=false) {
    const nodes = R.makePlan(state);
    return `<ol class="timeline ${compact?'compact':''}">${nodes.map((n,i) =>
      `<li ${['已完成','已复核','已取得','已确认'].includes(n.status)?'data-ready':''} class="${n.id==='citation-chase'?'accent':''}"><span>${String(i+1).padStart(2,'0')}</span>
      <div><b>${NODE_REGISTRY[n.id].name}</b>${compact?'':`<small>${nodeDescription(n)}</small>`}</div>
      ${state.started?`<em>${n.status}</em>`:''}</li>`).join('')}</ol>`;
  }
  function plan() {
    return `<div class="rs-grid"><section>
      ${heading('研究设计　/　协议 V1',state.started?'已锁定的研究计划':'确认执行计划')}
      <h2>${R.protocol.question}</h2><p>${scopeName()}。${allow?'全文核对发现缺口时，可按需追加一次引文追踪。':'不追踪补充材料，缺失结果在综述中单列。'}</p>
      <div class="rs-row">${state.started?primary('run','返回当前任务'):primary('start','确认协议并开始执行')+button('home','调整范围','link')}</div>
      ${protocolDetails()}
      <h3 class="rs-label">${R.makePlan(state).length} 个计划节点</h3>${timeline()}
      </section><aside class="notes"><h2>为什么采用深度分析？</h2>
        <p>问卷能说明观看意愿，却无法证明学员真的看完了课程。需要核实实际记录、比较分组，再判断结果是否一致。</p>
        <h3>预期交付</h3><p>综述正文、研究发现、逐项来源与可复现的执行清单。</p>
        ${state.started?'':button('custom','查看自定义流程 · 14 个节点','link')}
      </aside></div>`;
  }

  function compare(m) {
    const tally = (title,data) => {
      const pct = 100*data[0]/data[1];
      return `<div class="tally"><span>${title}</span><span class="rule"><i style="width:${pct}%"></i></span><b>${ratio(data)}</b></div>`;
    };
    return `<div class="compare"><div class="rs-between"><strong>${R.label(m)} · ${m.ref}</strong>
        <b class="delta">${R.signed(R.difference(m))}</b></div>${tally('提醒组',m.reminder)}${tally('对照组',m.control)}
        <small>${m.period} · （${ratio(m.reminder)} − ${ratio(m.control)}）× 100</small>
        ${m.note?`<p>${m.note}</p>`:''}</div>`;
  }
  function counts(e) {
    const c = e.counts;
    return `<div class="rs-counts"><strong>${c.materials} 份材料 · ${c.studies} 项研究</strong>
       <span>${c.eligible} 项符合</span><span>${c.pending} 项待补证</span><span>${c.background} 项背景</span></div>`;
  }
  function dispute() {
    const d = state.discussion;
    const role = d.reviewer ? '二审员' : '撰稿人';
    const initial = d.initial;
    return `<h2>两位评阅人意见相反</h2><p>待核对原句「两项研究均观察到完播率提高。」</p>
      <div class="rs-row"><b>模拟角色 · ${role}</b>${button('role',d.reviewer?'切换为撰稿人':'切换为二审员')}</div>
      ${d.reviewer ? `<fieldset><legend>核对 A1 和 B2 后，哪种表述成立？</legend>
        ${Object.entries(R.verdicts).map(([id,name])=>`<label class="radio"><input type="radio" name="verdict" value="${id}" ${initial?.verdict===id?'checked':''}>${name}</label>`).join('')}</fieldset>
        <label class="reason">裁决理由 · 仅演示，请勿填写真实资料<textarea maxlength="300" name="reason" rows="2" placeholder="请指出两组记录和结论的关系">${esc(initial?.reason||'')}</textarea></label>
        ${initial?strip('初判 · '+R.verdicts[initial.verdict],esc(initial.reason))+strip('评阅意见',R.views.join(' ')+'<span class="mock-tip" '+(tips?'':'hidden')+'> 预置建议 · 先核对分组标签，再比较差值方向。</span>'):''}
        <p role="alert" class="rs-warn"></p>
        ${initial?primary('adjudicate','签收裁决并纳入 B'):primary('initial','记录初判，查看分歧')}`:
        '<p>异议已登记，撰稿人不能代签。请由二审员独立判断。角色切换只模拟职责。</p>'}`;
  }

  function nextSteps(e) {
    const s = state;
    const b = R.current(s);
    const restricted = s.stage === 'restricted';
    const pending = s.stage === 'queued';
    const failed = s.stage === 'failed';
    const affected = '只更新 B 的材料、效果对照和关联正文，保留 A、C 及基础大纲。';
    const compose = R.canCompose(s) ? primary('compose',b?'生成研究综述':'生成受限综述') : '';
    let out = '';
    if (s.stage === 'offer') {
      out = `<h2>要补查研究 B 的完播记录吗？</h2>
      <p>${e.materials[1].note}</p>
      <div class="mock-tip" ${tips?'':'hidden'}>${strip('预置建议 · 追加引文追踪','问卷提到附表 B2，当前材料不足以比较实际效果。')}</div>
      <p><strong>9 → 10 个节点</strong>　全文精读后追加追踪。${affected}</p>
      <div class="rs-row">${primary('insert','追加补查')+button('decline','保留缺口，不补查')}</div>`;
    } else if (restricted || s.stage === 'declined') {
      out = `<h2>保留研究 B 的证据缺口</h2><p>${restricted?'协议限定使用现有材料。':'已决定不追加引文追踪。'}B 只有问卷，无法确定实际完播率。综述将单列这一限制。</p>${compose}`;
    } else if (s.discussion) {
      out = compare(e.materials[0])+compare(b)+dispute();
    } else if (s.stage === 'review') {
      out = `<h2>请核对 B2 ${b.version===2?'更正版':'补充报告'}</h2>
        <p>同一研究追加一份材料，研究数不变。确认前不计入效果分析。</p>${compare(b)}
        <div class="rs-row">${primary('approve','确认组别并纳入 B')+button('dispute','模拟评阅分歧')}</div>`;
    } else if (s.stage === 'accepted') {
      out = `<h2>${R.verdicts[e.verdict]}</h2><p>${e.effects.B < 0 ? '不能保留“两项均提高”的原句，结果将分别列出。':'更正后两项观察方向一致，尚不能据此证明因果关系。'}</p>
        ${compare(b)}<div class="rs-row">${s.report ? primary('result','查看当前综述'):compose}${button('undo','撤销 B 的确认','link')}</div>`;
    } else {
      out = `<h2>${failed?'补查失败':pending?'已追加引文追踪':'原版已撤回'}</h2>
        <p>${s.withdrawn?'出具方撤回 B2 v1，原有方向比较已失效。请重新获取更正后的组别记录。':'定向追踪研究 B 的附表 B2。等待期间可以先整理独立材料。'}</p>
        ${failed?strip('模拟故障 · 本次未取得附表','可重试当前节点或在综述中保留缺口。'+affected):''}
        <div class="rs-row">${primary('receive',failed?'重试补查':s.withdrawn?'取得更正报告':'取得补充报告')+(failed?'':button('fail','模拟补查失败','link'))}</div>
        ${compose?`<div class="rs-row">${button('compose','按现有证据生成受限综述')}</div>`:''}`;
    }
    return out;
  }
  function independent() {
    const w = state.independent;
    return w ? fold('A、C 与基础大纲已完成 · 保留原工作',`<p>${w.quality}</p><p>${w.background}</p><p>大纲 · ${w.outline.join(' / ')}</p>`)
      : `<div class="parallel"><h2>可独立推进的工作</h2><p>评估 A 的分组记录，整理 C 的访谈背景，搭建基础大纲。无需等候 B。</p>
        ${button('independent','继续可执行工作',state.stage==='offer'?'outline':'primary')}</div>`;
  }
  function changes() {
    if (!R.current(state) || state.discussion) return '';
    return `<div class="changes"><h3>材料变更演练</h3><p>普通复查失败会保留有效报告。原版被撤回时，旧比较和关联确认立即失效。</p><div class="rs-row">
      ${state.withdrawn?'':button('withdraw','模拟撤回 B2 原版')}
      ${state.stage==='accepted'?button('fail','模拟复查失败','link'):''}</div></div>`;
  }
  function run(e) {
    const nodes = R.makePlan(state);
    return `<section class="run-title">${heading('任务执行　/　学习提醒与课程完播率','核对研究证据')}
      ${counts(e)}</section><div class="run-grid">
      <aside class="progress-rail"><h3>执行计划 · ${nodes.length} 步</h3>${timeline(true)}
      ${state.inserted?`<p>补查已执行 ${state.attempts} 次</p>`:''}${button('home','查看协议与计划','link')}</aside>
      <section class="work-column">
        <div class="focus-work">${nextSteps(e)}</div>
        ${independent()}
        ${changes()}
        <div class="mobile-rail">${fold('查看执行计划 · '+nodes.length+' 步',timeline())}</div>
      </section>
      <aside class="notes"><h2>文献与证据</h2>${compare(e.materials[0])}
        ${sources(e.materials)}
        <label class="radio"><input type="checkbox" id="toggleTips" ${tips?'checked':''}>显示模拟 AI 建议</label>
        <small>关闭后可按相同协议手动研究。${scopeName()}。</small>
      </aside></div>`;
  }


  function history(m) {
    return `<ol class="journal">${m.events.map(ev=>`<li>
      <strong>${ev.seq} · ${actions[ev.action]}</strong>
      <small>${[ev.source, ev.effectB===null?'B 未纳入':'B '+R.signed(ev.effectB),
        ev.report?'综述 V'+ev.report:'',ev.data.attempt?'第 '+ev.data.attempt+' 次':''].filter(Boolean).join(' · ')}</small>
      ${ev.data.reason?`<p>${esc(ev.data.reason)}</p>`:''}
      ${ev.data.verdict?`<p>${R.verdicts[ev.data.verdict]} · ${ev.data.role}</p>`:''}
      ${ev.data.opinions?`<p>${ev.data.opinions.join(' ')}</p>`:''}</li>`).join('')}</ol>`;
  }
  function verification() {
    return fold('核验已有复现清单',`<p>选择本工具导出的 JSON，在本地按同版材料重放。不会覆盖当前工作。</p>
      <label>选择复现清单<input id="verifyFile" type="file" accept="application/json,.json"></label>
      <div id="verifyStatus" role="status"></div>`);
  }
  function result(e) {
    const m = R.manifest(state);
    const r = state.report;
    return `<div class="rs-grid"><section class="report">
      ${heading('研究成果　/　综述 V'+r.version+' · '+(r.confirmed?'已确认':'待研究者确认'),'学习提醒与课程完播率')}
      ${counts(e)}
      <h2>范围与方法</h2><p>${scopeName()}。${R.protocol.period}，比较设有对照组、记录实际完播率的研究。</p>
      <h2>研究发现</h2>
      ${r.claims.map(c=>`<p>${c.text} <small>${c.refs.map(id=>button('cite',id,'ref')).join(' ')}</small></p>`).join('')}
      <h2>研究限制</h2>
      <p>${state.independent.quality}现有材料不足以证明学习提醒普遍有效。</p>
      <div class="rs-row">${r.confirmed?button('export',icon('export')+'导出复现清单','primary'):primary('sign','确认研究成果')}
      ${button('run','返回核查','link')}${R.current(state)?button('undo','撤销 B 的确认','link'):''}</div>
      ${changes()}${article}
      </section><aside class="notes">
        <h2>来源与引用</h2>${sources(e.materials)}
        <h3>复现与交接</h3>
        <p>协议 V1 · ${m.nodes.length} 个节点 · 补查 ${state.attempts} 次</p>
        ${fold('查看观察差值',e.materials.filter(x=>x.reminder).map(compare).join(''))}
        ${fold('查看执行与裁决记录',history(m))}
        ${verification()}
        <small>清单包含模拟材料、执行记录与手填理由。仅供本地复核，不含身份认证。</small>
      </aside></div>`;
  }

  function render(focus=true) {
    const e = R.evidence(state);
    const panel = view === 'home' ? home()+`<div class="transfer">${verification()}</div>` :
      view === 'plan' ? plan() : view === 'run' ? run(e) : result(e);
    root.innerHTML = header()+`<div class="rs-page">
      <div class="rs-status" role="status">${esc(notice)}</div>${panel}
      <footer>内置虚构材料 · 本地计算 · 刷新后清除本次演练</footer>
    </div>`;
    if (focus) {
      const target = resetRequested ? root.querySelector('[data-act="cancel"]') : root.querySelector('h1');
      target.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  }
  function download() {
    let url;
    try {
      const body = JSON.stringify(R.manifest(state),null,2);
      url = URL.createObjectURL(new Blob([body],{type:'application/json'}));
      const a = document.createElement('a');
      a.href=url;
      a.download='asci-course-v'+state.report.version+'.json';
      a.click();
    } catch {
      root.querySelector('[role="status"]').textContent='导出失败，可以重试。研究成果仍保留在本页。';
    } finally {
      if (url) setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
  }
  root.addEventListener('change', async event=>{
    const input=event.target;
    if (input.name === 'scope') {
      allow = input.value==='track';
      const detail=root.querySelector('.intro details');
      detail.outerHTML=protocolDetails();
    }
    if (input.id==='toggleTips') {
      tips=input.checked;
      root.querySelectorAll('.mock-tip').forEach(n=>{n.hidden=!tips;});
    }
    if (input.id==='verifyFile' && input.files[0]) {
      const output=root.querySelector('#verifyStatus');
      try {
        const file = input.files[0];
        if (file.size>2000000) throw new Error('size');
        const m=JSON.parse(await file.text());
        if (!R.verify(m)) throw new Error('version');
        output.innerHTML=`<strong>已按同版材料复算 · ${m.events.length} 条记录一致</strong>
          ${m.materials.filter(x=>x.reminder).map(compare).join('')}
          ${m.withdrawn.map(v=>'<p>历史版本 · 已撤回</p>'+compare(v)).join('')}
          ${m.history.map(h=>fold('综述 V'+h.version+' · 形成时的记录',h.claims.map(c=>'<p>'+esc(c.text)+' 〔'+esc(c.refs.join('、'))+'〕</p>').join(''))).join('')}
          ${history(m)}`;
      } catch {
        output.textContent='无法复现。请核对资料包版本、文件内容及计算记录。';
      }
    }
  });
  root.addEventListener('click',event=>{
    const target=event.target.closest('[data-act]');
    if (!target) return;
    const act=target.dataset.act;
    notice='';
    if (act==='export') return download();
    if (act==='cite') {
      const label = Array.from(root.querySelectorAll('.notes summary b')).find(b=>b.textContent===target.textContent);
      if (label) {
        label.closest('details').open=true;
        label.closest('summary').focus({preventScroll:true});
        label.scrollIntoView({block:'center'});
      }
      return;
    }
    if (act==='custom') {
      root.hidden=true;
      document.body.classList.remove('research-mode');
      showScreen(1);
      renderScreen1();
      document.getElementById('backToStudy').focus();
      return;
    }
    resetRequested=act==='reset';
    if (act==='reset-ok') {
      state=R.create(); view='home'; allow=true; tips=true;
    } else if (act==='home') {
      view=state.started?'plan':'home';
    } else if (act==='plan' || act==='run' || act==='result') {
      view=act;
    } else if (actions[act]) {
      const input={allow};
      if (act==='role') input.reviewer=!state.discussion.reviewer;
      if (act==='initial' || act==='adjudicate') {
        input.reason=root.querySelector('textarea').value;
        input.verdict=root.querySelector('[name="verdict"]:checked')?.value;
      }
      const next=R.advance(state,act,input);
      if (next===state) {
        const error=root.querySelector('.rs-warn');
        if (error) error.textContent=input.reason?.trim() && input.verdict?'结论与组别差值不符，请重新核对。':'请选择判断并填写独立理由。';
        return;
      }
      state=next;
      view=(act==='compose' || act==='sign' || (act==='fail' && state.report))?'result':'run';
      if (act==='fail' && state.stage==='accepted') notice='本次复查失败。原材料未撤回，现有判断仍有效。';
      if (act==='undo') notice='已撤销 B 的纳入确认。依赖它的综述已失效。';
      if (act==='adjudicate') notice='二审已签收，初判与理由已记入清单。';
    }
    render();
  });
  document.getElementById('backToStudy').addEventListener('click',()=>{
    document.getElementById('screen1').classList.add('hidden');
    document.body.classList.add('research-mode');
    root.hidden=false;
    render();
  });
  render(false);
})();
