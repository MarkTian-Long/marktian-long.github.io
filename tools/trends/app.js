(function initTrendsApp(root) {
    'use strict';

    const contract = root.TrendsContract;
    const state = { data: null, activeBoardId: null, action: 'all', view: 'signals' };
    const actionLabels = { watch: '持续关注', compare: '横向对比', adopt: '评估落地', deep_dive: '继续深挖' };
    const reviewScopeLabels = { structure_only: '本轮仅结构检查', facts_verified: '事实逐条核验', candidate: '候选发现' };
    const metricKinds = {
        target: '目标值', proxy: '代理指标', 'offline-measured': '离线实测',
        'production-result': '生产结果', 'external-research': '外部研究',
    };
    const elements = {};

    function get(id) {
        return document.getElementById(id);
    }

    function make(tag, className, value) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (value !== undefined && value !== null) node.textContent = String(value);
        return node;
    }

    function append(parent, ...children) {
        children.filter(Boolean).forEach(child => parent.append(child));
        return parent;
    }

    function formatDate(value) {
        return value ? String(value) : '—';
    }

    function reviewScopeLabel() {
        return reviewScopeLabels[state.data.review_scope] || '复核范围未知';
    }

    function externalLink(className, label, url) {
        const link = make('a', className, label);
        if (contract.isSafeUrl(url)) {
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        return link;
    }

    function reviewScopeDetail() {
        if (state.data.review_scope === 'facts_verified' && state.data.facts_verified_at) {
            return `事实核验截至 ${formatDate(state.data.facts_verified_at)}`;
        }
        if (state.data.review_scope === 'candidate') return '候选来源记录，待结构检查与事实核验';
        return '历史事实未重验';
    }

    function sourceName(sourceId) {
        const board = state.data.boards.find(entry => entry.source && entry.source.id === sourceId);
        return board ? board.source.name : sourceId;
    }

    function setState(name) {
        elements.app.dataset.state = name;
        elements.loading.hidden = name !== 'loading';
        elements.error.hidden = name !== 'error';
        elements.content.hidden = name !== 'ready';
        elements.snapshotMeta.classList.toggle('is-pending', name !== 'ready');
        if (name !== 'ready') {
            elements.status.className = name === 'error' ? 'info-badge is-error' : 'info-badge';
            elements.status.textContent = name === 'error' ? '快照不可用' : '加载中…';
        }
    }

    function renderMeta(validation) {
        const freshness = validation.freshness;
        elements.status.className = freshness?.status === 'current' ? 'info-badge' : 'info-badge is-caution';
        elements.status.textContent = freshness ? freshness.label : '状态未知';
        elements.verification.textContent = reviewScopeLabel();
        elements.observed.textContent = formatDate(state.data.observed_at);
        elements.reviewed.textContent = formatDate(state.data.reviewed_at);
        elements.reviewDetail.textContent = reviewScopeDetail();
        elements.snapshotId.textContent = `快照编号 ${state.data.snapshot_id}`;
    }

    function renderBoardTabs() {
        elements.boardTabs.replaceChildren();
        state.data.boards.forEach((board, index) => {
            const button = make('button', 'board-tab info-choice');
            button.type = 'button';
            button.id = `board-tab-${index}`;
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-controls', elements.boardPanel.id);
            button.dataset.boardId = board.id;
            append(button, make('span', '', board.title), make('span', 'board-count'));
            button.addEventListener('click', () => {
                if (state.activeBoardId === board.id) return;
                state.activeBoardId = board.id;
                renderBoard();
            });
            elements.boardTabs.append(button);
        });
    }

    function navigateTabs(event) {
        const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'));
        const index = tabs.indexOf(event.target);
        if (index < 0) return;
        const positions = {
            ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length,
            Home: 0, End: tabs.length - 1,
        };
        const target = tabs[positions[event.key]];
        if (!target) return;
        event.preventDefault();
        target.focus();
        target.click();
    }

    function addField(parent, label, value, full) {
        const field = make('div', `judgment-field${full ? ' full' : ''}`);
        append(field, make('p', 'judgment-label', label), make('p', 'judgment-text', value));
        parent.append(field);
    }

    function buildJudgment(item, index) {
        const button = make('button', 'judgment-toggle');
        const panelId = `signal-${index}-judgment`;
        const panel = make('div', 'judgment-panel');
        button.type = 'button';
        button.setAttribute('aria-controls', panelId);
        panel.id = panelId;
        const grid = make('div', 'judgment-grid');
        addField(grid, '变化', item.judgment.change, true);
        const evidenceField = make('div', 'judgment-field full');
        const evidenceLabel = state.data.review_scope === 'structure_only'
            ? '历史观察记录（非独立证据）'
            : state.data.review_scope === 'facts_verified' ? '事实核验记录' : '候选来源记录（待结构与事实核验）';
        append(evidenceField, make('p', 'judgment-label', evidenceLabel));
        const evidence = make('ul', 'evidence-list');
        item.judgment.evidence.forEach(entry => evidence.append(make('li', '', entry)));
        evidenceField.append(evidence);
        grid.append(evidenceField);
        addField(grid, '影响', item.judgment.impact, false);
        addField(grid, '不确定性', item.judgment.uncertainty, false);
        addField(grid, '下一步', item.judgment.next_step, false);
        if (item.judgment.next_question) addField(grid, '下一研究问题', item.judgment.next_question, false);
        panel.append(grid);
        function setExpanded(expanded) {
            button.setAttribute('aria-expanded', String(expanded));
            button.textContent = expanded ? '收起我的判断' : '展开我的判断与下一步';
            button.setAttribute('aria-label', `${button.textContent} · ${item.title}`);
            panel.hidden = !expanded;
        }
        setExpanded(false);
        button.addEventListener('click', () => setExpanded(panel.hidden));
        return [button, panel];
    }

    function buildSignalCard(item, index) {
        const featured = item.id === state.data.featured_id;
        const card = make('article', `signal-card${featured ? ' featured' : ''}`);
        card.dataset.signalId = item.id;
        card.dataset.actions = item.actions.join(' ');
        const top = make('div', 'signal-top');
        const rank = make('span', 'signal-rank', `#${item.rank}`);
        const title = make('h3', 'signal-title');
        title.append(externalLink('signal-link', item.title, item.url));
        if (featured) title.append(make('span', 'featured-label', '核心信号'));
        const source = make('span', 'source-chip', sourceName(item.source_id));
        append(top, rank, title, source);
        const summary = make('p', 'signal-summary', item.summary);
        const meta = make('div', 'signal-meta');
        append(meta,
            make('span', '', `快照观察 ${formatDate(item.observed_at)}`),
            make('span', '', `${reviewScopeLabel()}，${reviewScopeDetail()}`),
            append(make('span', 'signal-actions'),
                ...item.actions.map(action => make('span', 'action-chip', actionLabels[action] || action))));
        const metrics = make('div', 'metric-list');
        item.metrics.forEach(metric => {
            const metricNode = make('div', 'metric');
            const metricSource = externalLink('metric-source', '指标来源', metric.source_url);
            metricSource.setAttribute('aria-label', `指标来源 · ${item.title} · ${metric.label}`);
            append(metricNode,
                make('span', 'metric-label', metric.label),
                make('strong', 'metric-value', metric.value),
                make('span', 'metric-date', `${metricKinds[metric.kind]} · ${formatDate(metric.as_of)}`),
                metricSource,
                make('span', 'metric-note', `${metric.definition} ${metric.caveat}`));
            metrics.append(metricNode);
        });
        append(card, top, summary, meta, metrics);
        append(card, ...buildJudgment(item, index));
        return card;
    }

    function renderBoard() {
        const actionLabel = actionLabels[state.action] || '全部行动';
        state.data.boards.forEach((board, index) => {
            const tab = elements.boardTabs.children[index];
            const active = board.id === state.activeBoardId;
            const items = state.action === 'all' ? board.items : board.items.filter(item => item.actions.includes(state.action));
            tab.setAttribute('aria-selected', String(active));
            tab.setAttribute('aria-label', `${board.title}，${actionLabel} ${items.length} 条`);
            tab.querySelector('.board-count').textContent = items.length;
            if (!active) return;
            elements.boardPanel.setAttribute('aria-labelledby', tab.id);
            elements.resultCount.textContent = state.action === 'all'
                ? `${board.title} · 共 ${items.length} 条`
                : `${board.title} · ${actionLabel} ${items.length} / ${board.items.length} 条`;
            elements.boardIntro.textContent = board.ranking_basis;
            elements.signals.replaceChildren(...items.map(buildSignalCard));
            elements.filterEmpty.hidden = items.length > 0;
        });
    }

    function renderSources() {
        elements.sources.replaceChildren();
        const boards = state.data.boards;
        const current = boards.find(board => board.id === state.activeBoardId);
        [current, ...boards.filter(board => board !== current)].forEach(board => {
            const source = board.source;
            const card = make('article', 'source-card');
            const title = make('h3', '', board.title);
            if (board === current) title.append(make('span', 'featured-label', '当前板块'));
            const meta = make('p', 'meta-line');
            append(meta, make('span', '', `来源记录 ${formatDate(source.as_of)}`),
                make('span', '', `快照观察 ${formatDate(state.data.observed_at)}`));
            const link = externalLink('source-link', source.url, source.url);
            append(card, title, make('p', '', board.intro), make('p', 'ranking-basis', board.ranking_basis),
                meta, make('strong', 'source-name', source.name), link);
            elements.sources.append(card);
        });
    }

    function setView(view) {
        state.view = view;
        const signals = view === 'signals';
        if (!signals) renderSources();
        elements.viewSignals.setAttribute('aria-selected', String(signals));
        elements.viewSources.setAttribute('aria-selected', String(!signals));
        elements.signalsPanel.hidden = !signals;
        elements.sourcesPanel.hidden = signals;
    }

    function showError(error) {
        const reason = error.message || '';
        let message = '暂时无法读取快照，请稍后重试。';
        if (location.protocol === 'file:') message = '浏览器可能阻止了本地文件读取，请通过 HTTP 静态服务打开本页。';
        else if (reason === 'HTTP 404') message = '快照文件不存在（HTTP 404），请稍后重试。';
        else if (error instanceof SyntaxError) message = '快照文件的 JSON 格式有误，暂时无法显示。';
        else if (/items must not be empty/.test(reason)) message = '快照包含空板块，没有可用条目。';
        else if (error.name === 'ContractError') message = '快照未通过结构检查，暂时无法显示。';
        elements.errorDetail.textContent = message;
        setState('error');
    }

    async function loadData() {
        setState('loading');
        try {
            const response = await fetch('./data/trends.json', { cache: 'no-store' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            const validation = contract.assertValidSnapshot(data, { now: new Date() });
            state.data = data;
            state.activeBoardId = data.boards[0].id;
            state.action = 'all';
            elements.action.value = 'all';
            renderMeta(validation);
            renderBoardTabs();
            renderBoard();
            setView('signals');
            setState('ready');
        } catch (error) {
            showError(error);
        }
    }

    function init() {
        Object.assign(elements, {
            app: get('app'), loading: get('loading-state'), error: get('error-state'), content: get('workspace-content'),
            errorDetail: get('error-detail'), retry: get('retry-button'), status: get('snapshot-status'),
            snapshotMeta: get('snapshot-meta'), verification: get('verification-status'),
            observed: get('observed-at'), reviewed: get('reviewed-at'),
            reviewDetail: get('review-detail'), snapshotId: get('snapshot-id'), boardTabs: get('board-tabs'),
            boardPanel: get('board-panel'), resultCount: get('result-count'),
            boardIntro: get('board-intro'), signals: get('signals-list'), filterEmpty: get('filter-empty'),
            sources: get('sources-list'), action: get('action-filter'), viewSignals: get('view-tab-signals'),
            viewSources: get('view-tab-sources'), signalsPanel: get('signals-panel'), sourcesPanel: get('sources-panel'),
        });
        elements.retry.addEventListener('click', loadData);
        elements.boardTabs.addEventListener('keydown', navigateTabs);
        elements.viewSignals.parentElement.addEventListener('keydown', navigateTabs);
        get('clear-filter').addEventListener('click', () => {
            state.action = 'all';
            elements.action.value = 'all';
            renderBoard();
            elements.action.focus();
        });
        elements.action.addEventListener('change', event => {
            state.action = event.target.value;
            renderBoard();
        });
        elements.viewSignals.addEventListener('click', () => setView('signals'));
        elements.viewSources.addEventListener('click', () => setView('sources'));
        loadData();
    }

    root.TrendsApp = Object.freeze({ init, loadData });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
}(window));
