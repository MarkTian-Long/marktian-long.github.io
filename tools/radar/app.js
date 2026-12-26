(function initializeRadarApp() {
    const state = {
        data: null,
        selectedIntentId: '',
        filters: {
            language: '',
            type: '',
            topic: '',
            priority: ''
        }
    };

    const LABELS = {
        language: { en: '英文', zh: '中文' },
        type: { blog: '技术博客', essay: '长文', newsletter: 'Newsletter', community: '社区', media: '媒体' },
        role: { primary: '主线', analysis: '分析', community: '社区', bridge: '桥接' },
        updateCadence: { daily: '每日', weekly: '每周', monthly: '每月', irregular: '不定期', ongoing: '持续' },
        priority: { core: '核心', supporting: '补充', watch: '观察' },
        access: { open: '开放', partial: '部分开放', subscription: '订阅', account: '需登录' },
        manualStatus: { reviewed: '已逐条复核', 'needs-review': '待逐条复核', 'not-reviewed': '尚未逐条复核' },
        stage: { search: '搜索', verify: '验证', synthesize: '综合', distill: '沉淀' },
        cadence: { quarterly: '每季度', monthly: '每月', weekly: '每周' }
    };

    const PRIORITY_ORDER = { core: 0, supporting: 1, watch: 2 };

    function getElement(id) {
        return document.getElementById(id);
    }

    function createElement(tagName, className, text) {
        const element = document.createElement(tagName);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
    }

    function validRadarData(data) {
        return Boolean(data && data.meta && Array.isArray(data.intents) && Array.isArray(data.sources) && Array.isArray(data.workflowTools));
    }

    function safeHttpsUrl(value) {
        try {
            const url = new URL(value);
            return url.protocol === 'https:' ? url.href : '#';
        } catch (error) {
            return '#';
        }
    }

    function showDataError() {
        document.body.dataset.radarState = 'error';
        const errorBox = getElement('dataError');
        if (errorBox) errorBox.hidden = false;
        document.querySelectorAll('.info-meta, .intent-section, .filter-section, .sources-section, .workflow-section .section-heading, #workflowList').forEach((element) => {
            element.hidden = true;
        });
    }

    function renderMeta() {
        const { data } = state;
        const languageCounts = data.sources.reduce((counts, source) => {
            counts[source.language] = (counts[source.language] || 0) + 1;
            return counts;
        }, {});
        const reviewedCount = data.sources.filter((source) => source.manualStatus === 'reviewed').length;
        const reviewSummary = reviewedCount > 0 ? `已逐条复核 ${reviewedCount} 条` : '待逐条复核';
        getElement('dataStatus').textContent = `人工整理 · ${reviewSummary}`;
        getElement('coverageSummary').textContent = `${data.sources.length} 个信源 · 英文 ${languageCounts.en || 0} · 中文 ${languageCounts.zh || 0}`;
        getElement('lastUpdated').textContent = data.meta.updatedAt;
        getElement('reviewCadence').textContent = LABELS.cadence[data.meta.reviewCadence] || data.meta.reviewCadence;
        const nextStep = getElement('nextStep');
        nextStep.href = data.meta.nextStep.href;
        getElement('snapshotLink').href = data.meta.nextStep.href;
        nextStep.firstChild.textContent = `进入${data.meta.nextStep.label} `;
    }

    function renderIntents() {
        const intentGrid = getElement('intentGrid');
        intentGrid.replaceChildren();
        state.data.intents.forEach((intent) => {
            const button = createElement('button', 'intent-card');
            button.type = 'button';
            button.dataset.intent = intent.id;
            button.setAttribute('aria-pressed', 'false');
            button.append(
                createElement('strong', 'intent-label', intent.label),
                createElement('span', 'intent-question', intent.question),
                createElement('span', 'intent-foot')
            );
            button.addEventListener('click', () => {
                state.selectedIntentId = state.selectedIntentId === intent.id ? '' : intent.id;
                renderSources();
            });
            intentGrid.append(button);
        });
    }

    function updateIntentState(intent, sources) {
        const visible = new Set(sources.map((source) => source.id));
        const filtering = Object.values(state.filters).some(Boolean);
        getElement('intentGrid').querySelectorAll('[data-intent]').forEach((button) => {
            const question = state.data.intents.find((item) => item.id === button.dataset.intent);
            const count = question.sourceIds.filter((id) => visible.has(id)).length;
            button.setAttribute('aria-pressed', String(question === intent));
            button.querySelector('.intent-foot').textContent = filtering
                ? `推荐 ${question.sourceIds.length} · 符合筛选 ${count}`
                : `推荐 ${question.sourceIds.length} 个信源`;
        });
        const activeIntent = getElement('activeIntent');
        activeIntent.textContent = intent
            ? `${intent.label} · ${intent.description}`
            : '优先级表示建议阅读顺序，不代表可信度。';
    }

    function addOptions(selectId, values, labels) {
        const select = getElement(selectId);
        values.forEach((value) => select.append(createElement('option', '', labels[value] || value)));
        values.forEach((value, index) => {
            select.options[index + 1].value = value;
        });
    }

    function renderFilters() {
        const sources = state.data.sources;
        addOptions('languageFilter', [...new Set(sources.map((source) => source.language))], LABELS.language);
        addOptions('typeFilter', [...new Set(sources.map((source) => source.type))], LABELS.type);
        addOptions('topicFilter', state.data.meta.topicOptions.map((topic) => topic.id), Object.fromEntries(state.data.meta.topicOptions.map((topic) => [topic.id, topic.label])));
        addOptions('priorityFilter', ['core', 'supporting', 'watch'], LABELS.priority);

        ['languageFilter', 'typeFilter', 'topicFilter', 'priorityFilter'].forEach((id) => {
            getElement(id).addEventListener('change', (event) => {
                state.filters[event.target.name] = event.target.value;
                renderSources();
            });
        });
        getElement('filterForm').addEventListener('submit', (event) => event.preventDefault());
        getElement('clearFilters').addEventListener('click', () => clearFilters());
        getElement('resetFilters').addEventListener('click', () => clearFilters());
    }

    function clearFilters(keys = Object.keys(state.filters)) {
        const recovering = !getElement('emptyState').hidden;
        keys.forEach((key) => {
            state.filters[key] = '';
            getElement(`${key}Filter`).value = '';
        });
        renderSources();
        if (recovering) getElement('resultsSummary').focus();
    }

    function matchesFilters(source, filters = state.filters) {
        return (!filters.language || source.language === filters.language)
            && (!filters.type || source.type === filters.type)
            && (!filters.topic || source.topics.includes(filters.topic))
            && (!filters.priority || source.priority === filters.priority);
    }

    function orderedSources(recommendationOrder) {
        return state.data.sources
            .map((source, index) => ({ source, index }))
            .filter(({ source }) => matchesFilters(source))
            .sort((left, right) => {
                const leftIntent = recommendationOrder.has(left.source.id) ? recommendationOrder.get(left.source.id) : Number.MAX_SAFE_INTEGER;
                const rightIntent = recommendationOrder.has(right.source.id) ? recommendationOrder.get(right.source.id) : Number.MAX_SAFE_INTEGER;
                if (leftIntent !== rightIntent) return leftIntent - rightIntent;
                const priorityDifference = (PRIORITY_ORDER[left.source.priority] || 0) - (PRIORITY_ORDER[right.source.priority] || 0);
                return priorityDifference || left.index - right.index;
            })
            .map(({ source }) => source);
    }

    function createChip(text, modifier) {
        return createElement('span', `meta-chip${modifier ? ` ${modifier}` : ''}`, text);
    }

    function createDetail(label, values) {
        const detail = createElement('div', 'source-detail');
        detail.append(createElement('span', 'source-detail-label', label), createElement('p', '', values.join('；')));
        return detail;
    }

    function createSourceCard(source, recommendation) {
        const card = createElement('a', 'source-card');
        card.dataset.sourceId = source.id;
        card.href = safeHttpsUrl(source.url);
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const cardTop = createElement('div', 'source-card-top');
        cardTop.append(createElement('span', 'source-type', `${LABELS.type[source.type]} · ${LABELS.role[source.role]}`));
        if (recommendation) {
            cardTop.append(createElement('span', 'intent-match', `${recommendation.label}推荐`));
        }
        card.append(cardTop, createElement('h3', '', source.name), createElement('p', 'source-description', source.description));

        const meta = createElement('div', 'source-meta');
        meta.append(
            createChip(LABELS.language[source.language]),
            createChip(LABELS.updateCadence[source.updateCadence]),
            createChip(`优先级 · ${LABELS.priority[source.priority]}`, `priority-${source.priority}`),
            createChip(LABELS.access[source.access])
        );
        card.append(meta);

        const details = createElement('div', 'source-card-details');
        details.append(createDetail('适合任务', source.bestFor), createDetail('盲区', source.blindSpot));
        card.append(details);

        const retention = createElement('div', 'retention-block');
        retention.append(createElement('span', 'retention-label', '保留理由'), createElement('p', 'retention-copy', source.retentionReason));
        card.append(retention);

        const footer = createElement('div', 'source-card-footer');
        const review = createElement('div', 'manual-status', LABELS.manualStatus[source.manualStatus]);
        review.append(createElement('span', 'checked-date', source.lastReviewedAt ? `最近逐条复核 ${source.lastReviewedAt}` : '逐条复核日期：待补'));
        footer.append(review);
        footer.append(createElement('span', 'source-action', '打开来源 ↗'));
        card.append(footer);
        return card;
    }

    function renderRecovery() {
        const suggestions = getElement('filterSuggestions');
        suggestions.replaceChildren();
        for (const [key, value] of Object.entries(state.filters)) {
            if (!value) continue;
            const relaxed = { ...state.filters, [key]: '' };
            const count = state.data.sources.filter((source) => matchesFilters(source, relaxed)).length;
            if (!count) continue;
            const label = getElement(`${key}Filter`).selectedOptions[0].textContent;
            const button = createElement('button', 'button button-primary', `取消“${label}” · 查看 ${count} 个`);
            button.type = 'button';
            button.addEventListener('click', () => clearFilters([key]));
            suggestions.append(button);
        }
        suggestions.hidden = !suggestions.childElementCount;
        getElement('recoveryHint').textContent = suggestions.hidden
            ? '需要放宽至少两个条件，也可以清空全部筛选。'
            : '取消一项筛选，保留其他条件。';
    }

    function renderSources() {
        const intent = state.data.intents.find((candidate) => candidate.id === state.selectedIntentId);
        const recommendations = new Map((intent ? intent.sourceIds : []).map((id, index) => [id, index]));
        const sources = orderedSources(recommendations);
        updateIntentState(intent, sources);
        const sourceList = getElement('sourceList');
        const emptyState = getElement('emptyState');
        sourceList.replaceChildren(...sources.map((source) => createSourceCard(source, recommendations.has(source.id) ? intent : null)));
        sourceList.hidden = sources.length === 0;
        emptyState.hidden = sources.length !== 0;
        let summary = `${sources.length} / ${state.data.sources.length} 个信源`;
        if (!sources.length) {
            renderRecovery();
            summary += intent ? ` · 无匹配，保留“${intent.label}”` : ' · 没有匹配项';
        } else if (intent) {
            const count = sources.filter((source) => recommendations.has(source.id)).length;
            summary += ` · “${intent.label}”推荐`;
            if (!count) summary += '的信源均被筛除，清空筛选即可查看。';
            else if (count === sources.length) summary += `中有 ${count} 个符合筛选`;
            else summary += `的 ${count} 个在前，其余按优先级排列。`;
        } else {
            summary += ' · 按核心、补充、观察排序';
        }
        getElement('resultsSummary').textContent = summary;
    }

    function renderWorkflow() {
        const workflowList = getElement('workflowList');
        workflowList.replaceChildren();
        state.data.workflowTools.forEach((tool) => {
            const item = createElement('li', 'workflow-step');
            item.append(createElement('h3', '', LABELS.stage[tool.stage] || tool.stage), createElement('p', '', tool.description));
            const link = createElement('a', '', `使用 ${tool.name} ↗`);
            link.href = safeHttpsUrl(tool.url);
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            item.append(link);
            workflowList.append(item);
        });
    }

    function init() {
        try {
            if (!validRadarData(window.RADAR_DATA)) {
                showDataError();
                return;
            }
            state.data = window.RADAR_DATA;
            renderMeta();
            renderIntents();
            renderFilters();
            renderWorkflow();
            renderSources();
            document.body.dataset.radarState = 'ready';
        } catch (error) {
            showDataError();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
