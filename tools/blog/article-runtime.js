(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.BlogArticleRuntime = api;
  if (typeof document !== 'undefined') api.boot();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var SHARED_THEME_KEY = 'blog_theme';
  var LEGACY_THEME_KEY = 'blog-theme';
  var ARTICLE_LINK_STYLESHEET = 'article-links.css';
  var REFERENCE_HEADING = '参考资料';
  var RELATION_LABELS = {
    builds_on: '承接前文', follow_up: '后续延展', revises: '修正前文',
    revised_by: '后续修正', companion: '并列阅读', same_topic: '同主题'
  };

  function dateCompare(a, b) { return String(b.date).localeCompare(String(a.date)); }
  function overlap(a, b) {
    var right = new Set(b || []);
    return (a || []).filter(function (value) { return right.has(value); }).length;
  }
  function relationLabel(type, inverse) {
    if (type === 'builds_on') return inverse ? 'follow_up' : 'builds_on';
    if (type === 'revises') return inverse ? 'revised_by' : 'revises';
    return 'companion';
  }
  function normalizedText(value) { return String(value || '').replace(/\s+/g, ' ').trim(); }
  function readingUnitsFromText(value) {
    var text = String(value || '');
    var chineseCharacters = (text.match(/[\u3400-\u9fff]/g) || []).length;
    var latinWordGroups = (text.match(/[A-Za-z0-9]+(?:[.'/-][A-Za-z0-9]+)*/g) || []).length;
    return chineseCharacters + latinWordGroups;
  }
  function formatReadingMeta(units) {
    var readingUnits = Math.max(0, Math.floor(Number(units) || 0));
    var roundedUnits = Math.max(100, Math.round(readingUnits / 100) * 100);
    var minutes = Math.max(1, Math.ceil(readingUnits / 400));
    return '约 ' + roundedUnits.toLocaleString('en-US') + ' 字 · ' + minutes + ' 分钟阅读';
  }
  function isReferenceHeading(value) { return normalizedText(value) === REFERENCE_HEADING; }
  function isReferenceNote(value) { return /^来源可信度(?:说明)?[：:]/.test(normalizedText(value)); }
  function referenceDisclosureCopy(sourceCount, expanded) {
    var count = Number(sourceCount) > 0 ? Math.floor(Number(sourceCount)) : 0;
    var action = expanded ? '收起' : '展开';
    return { text: count ? action + ' ' + count + ' 条来源' : action + '参考资料', expanded: Boolean(expanded) };
  }
  function shouldExpandReferenceForHash(hash, headingId) {
    var value = String(hash || '').replace(/^#/, '');
    try { value = decodeURIComponent(value); } catch (error) { /* Keep malformed hashes inert. */ }
    return Boolean(value) && value === String(headingId || '');
  }
  function isReferenceTerminator(node) {
    var id = String((node && node.id) || '');
    var className = String((node && node.className) || '');
    return id === 'continueReading' || id === 'postNav' || /(^|\s)(continue-reading|post-nav|footer-nav)(\s|$)/.test(className);
  }
  function hasClass(node, className) { return new RegExp('(^|\\s)' + className + '(\\s|$)').test(String((node && node.className) || '')); }
  function isReadingReferenceHeading(node) {
    return String((node && node.tagName) || '').toUpperCase() === 'H2'
      && (isReferenceHeading(node.text) || hasClass(node, 'reference-section'));
  }
  function isReadingExcludedNode(node) {
    var tagName = String((node && node.tagName) || '').toUpperCase();
    return tagName === 'PRE' || tagName === 'FIGURE' || tagName === 'SCRIPT' || tagName === 'STYLE' || hasClass(node, 'refs');
  }
  function readingTextFromNodes(nodes) {
    var referencesStarted = false;
    return (nodes || []).reduce(function (parts, node) {
      if (referencesStarted || isReferenceTerminator(node)) return parts;
      if (isReadingReferenceHeading(node)) { referencesStarted = true; return parts; }
      if (!isReadingExcludedNode(node) && normalizedText(node.text)) parts.push(normalizedText(node.text));
      return parts;
    }, []).join(' ');
  }
  function readingTextFromArticleBody(body) {
    if (!body || !body.cloneNode) return '';
    var clone = body.cloneNode(true);
    clone.querySelectorAll('pre,figure,script,style,.refs').forEach(function (element) { element.remove(); });
    return readingTextFromNodes(Array.prototype.slice.call(clone.children).map(referenceDescriptor));
  }
  function renderReadingMeta() {
    var metadata = document.querySelector('.post-meta');
    var date = metadata && metadata.querySelector('.post-date');
    var body = document.querySelector('.post-body');
    if (!metadata || !date || !body) return null;
    var readingText = readingTextFromArticleBody(body);
    if (!readingText) return null;
    var target = metadata.querySelector('.post-reading-meta');
    if (!target) {
      target = document.createElement('span'); target.className = 'post-reading-meta';
      date.parentNode.insertBefore(target, date.nextSibling);
    }
    var copy = formatReadingMeta(readingUnitsFromText(readingText));
    target.textContent = copy; target.setAttribute('aria-label', '文章阅读信息：' + copy);
    return target;
  }
  function referencePresentationRoles(nodes) {
    var active = false;
    var terminated = false;
    return (nodes || []).map(function (node) {
      if (terminated || isReferenceTerminator(node)) { terminated = true; return null; }
      var tagName = String((node && node.tagName) || '').toUpperCase();
      if (!active) {
        if (tagName === 'H2' && isReferenceHeading(node.text)) { active = true; return 'reference-heading'; }
        return null;
      }
      if (tagName === 'H3') return 'reference-group';
      if (tagName === 'UL' || tagName === 'OL') return 'reference-list';
      if (tagName === 'P') return isReferenceNote(node.text) ? 'reference-note' : 'reference-copy';
      return null;
    });
  }
  function explicitCandidates(posts, current) {
    var bySlug = new Map(posts.map(function (post) { return [post.slug, post]; }));
    var seen = new Set();
    var result = [];
    function add(slug, type, inverse, priority) {
      if (seen.has(slug) || !bySlug.has(slug)) return;
      seen.add(slug);
      result.push({ post: bySlug.get(slug), relationType: relationLabel(type, inverse), priority: priority });
    }
    (current.relations || []).forEach(function (relation, index) { add(relation.slug, relation.type, false, index); });
    posts.filter(function (post) { return post.slug !== current.slug; }).sort(dateCompare).forEach(function (post, index) {
      (post.relations || []).filter(function (relation) { return relation.slug === current.slug; })
        .forEach(function (relation) { add(post.slug, relation.type, true, 100 + index); });
    });
    return result.sort(function (a, b) { return a.priority - b.priority || dateCompare(a.post, b.post); });
  }
  function selectContinueReading(posts, currentSlug, bodyLinkedSlugs) {
    var current = posts.find(function (post) { return post.slug === currentSlug; });
    if (!current) return [];
    var bodyLinks = new Set(bodyLinkedSlugs || []);
    var selected = explicitCandidates(posts, current);
    if (selected.length >= 3) return selected;
    var selectedSlugs = new Set(selected.map(function (candidate) { return candidate.post.slug; }));
    posts.filter(function (post) {
      return post.slug !== current.slug && !selectedSlugs.has(post.slug) && !bodyLinks.has(post.slug)
        && overlap(current.topics, post.topics) > 0;
    }).map(function (post) {
      return { post: post, relationType: 'same_topic', topicOverlap: overlap(current.topics, post.topics),
        tagOverlap: overlap(current.tags, post.tags), categoryMatch: current.category === post.category ? 1 : 0 };
    }).sort(function (a, b) {
      return b.topicOverlap - a.topicOverlap || b.tagOverlap - a.tagOverlap || b.categoryMatch - a.categoryMatch || dateCompare(a.post, b.post);
    }).slice(0, 3 - selected.length).forEach(function (candidate) { selected.push(candidate); });
    return selected;
  }

  function loadArticleLinkStyles() {
    if (document.querySelector('link[data-blog-link-styles]')) return;
    var script = document.currentScript || document.querySelector('script[src$="article-runtime.js"]');
    var link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = script && script.src ? new URL(ARTICLE_LINK_STYLESHEET, script.src).href : ARTICLE_LINK_STYLESHEET;
    link.setAttribute('data-blog-link-styles', ''); document.head.appendChild(link);
  }
  function readTheme() {
    try {
      var saved = localStorage.getItem(SHARED_THEME_KEY);
      if (saved !== null) return saved === 'dark' ? 'dark' : 'light';
      var legacy = localStorage.getItem(LEGACY_THEME_KEY);
      if (legacy !== null) { var migrated = legacy === 'dark' ? 'dark' : 'light'; localStorage.setItem(SHARED_THEME_KEY, migrated === 'dark' ? 'dark' : ''); localStorage.removeItem(LEGACY_THEME_KEY); return migrated; }
    } catch (error) { /* localStorage can be restricted. */ }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme() { document.body.dataset.theme = readTheme(); }
  function showMetadataFallback() {
    if (document.getElementById('metadataFallback')) return;
    var header = document.querySelector('.post-header'); if (!header) return;
    var note = document.createElement('p'); note.id = 'metadataFallback'; note.setAttribute('role', 'status');
    note.style.cssText = 'margin-top:12px;font-size:.75rem;color:var(--text-2);'; note.textContent = '文章索引暂时不可用，正文仍可正常阅读。'; header.appendChild(note);
  }
  function currentSlug() { var match = location.pathname.match(/\/posts\/([^/]+)\.html$/); return match ? match[1] : ''; }
  function articleHref(post) {
    if (!post || typeof post.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) return null;
    var filename = post.slug + '.html';
    return post.url === 'posts/' + filename ? filename : null;
  }
  function shareCardHref(post) { return '../share-card.html?slug=' + encodeURIComponent(post.slug); }
  function bodyLinkedSlugs(posts) {
    var links = new Set(); var byPath = new Map(posts.map(function (post) { return [post.url, post.slug]; }));
    document.querySelectorAll('.post-body a[href]').forEach(function (link) {
      try { var match = new URL(link.href, location.href).pathname.match(/\/tools\/blog\/(posts\/[^/]+\.html)$/); if (match && byPath.has(match[1])) links.add(byPath.get(match[1])); } catch (error) { /* Ignore malformed links. */ }
    });
    return links;
  }
  function textSpan(className, value) {
    var span = document.createElement('span');
    span.className = className; span.textContent = value;
    return span;
  }
  function renderTags(post) {
    var target = document.getElementById('post-tags');
    if (target) target.replaceChildren.apply(target, post.tags.concat(post.topics).map(function (tag) { return textSpan('tag', tag); }));
  }
  function renderShareCardLink(post) {
    var topBar = document.querySelector('.top-bar');
    if (!topBar || document.getElementById('shareCardLink')) return;
    var link = document.createElement('a');
    link.id = 'shareCardLink'; link.className = 'share-card-link'; link.href = shareCardHref(post);
    link.textContent = '生成分享图'; link.setAttribute('aria-label', '为《' + post.title + '》生成分享图');
    link.classList.toggle('share-card-after-review', Boolean(topBar.querySelector('.review-map-link')));
    topBar.appendChild(link);
  }
  function initializeReviewMap() {
    var link = document.querySelector('.top-bar .review-map-link');
    if (!link || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
    var style = document.createElement('style');
    style.textContent = [
      '.top-bar .review-map-link{display:inline-flex;align-items:center;min-height:44px;margin-left:auto;padding:.32rem .62rem;border:1px solid var(--border);border-radius:999px;background:var(--bg-subtle);color:var(--text-2);font-size:.75rem;text-decoration:none;white-space:nowrap}',
      '.top-bar .share-card-after-review{margin-left:0;white-space:nowrap}',
      '.review-map-link:hover,.review-map-dialog a:hover,.review-map-dialog button:hover{color:var(--clay)}',
      '.review-map-link:focus-visible,.review-map-dialog :focus-visible{outline:2px solid var(--clay);outline-offset:2px}',
      'html:has(.review-map-dialog[open]),body:has(.review-map-dialog[open]){overflow:hidden}',
      '.review-map-dialog{box-sizing:border-box;width:min(1080px,94vw);max-width:100%;max-height:94dvh;margin:auto;padding:1rem;border:1px solid var(--border);border-radius:12px;background:var(--bg);color:var(--text-1);overflow:hidden}',
      '.review-map-dialog[open]{display:flex;flex-direction:column;gap:.65rem}',
      '.review-map-dialog::backdrop{background:var(--text-1);opacity:.45}',
      '[data-theme="dark"] .review-map-dialog::backdrop{background:var(--bg);opacity:.8}',
      '.review-map-controls{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem}',
      '.review-map-controls strong{margin-right:auto;font-size:1rem}',
      '.review-map-controls a,.review-map-controls button{padding:.35rem .5rem;min-height:44px;display:inline-flex;align-items:center;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle);color:var(--text-2);font:inherit;font-size:.8rem;text-decoration:none;cursor:pointer;box-sizing:border-box}',
      '.review-map-controls button:disabled{opacity:.55;cursor:default}',
      '.review-map-frame{min-height:0;overflow:auto;overscroll-behavior:contain;background:var(--bg-subtle);border:1px solid var(--border);border-radius:8px}',
      '.review-map-frame img{display:block;width:auto;height:auto;max-width:100%;max-height:72dvh;margin:auto}',
      '.review-map-frame img[hidden],.review-map-copy:empty{display:none}',
      '.review-map-frame.is-zoomed img{width:max(100%,1280px);max-width:none;max-height:none;margin:0}',
      '.review-map-copy{margin:0;color:var(--text-2);font-size:.85rem;line-height:1.45}',
      '@media(max-width:600px){.review-map-dialog{width:100%;height:100dvh;max-height:100dvh;border:0;border-radius:0;padding:.75rem}.review-map-frame{flex:1;display:flex;flex-direction:column}.review-map-frame.is-zoomed{display:block}}'
    ].join('');
    document.head.appendChild(style);
    var dialog = document.createElement('dialog');
    dialog.className = 'review-map-dialog';
    dialog.setAttribute('aria-labelledby', 'review-map-heading');
    dialog.innerHTML = '<div class="review-map-controls"><strong id="review-map-heading">认知回顾</strong><button type="button" data-zoom aria-pressed="false" disabled>放大</button><a data-original target="_blank" rel="noopener">查看原图</a><button type="button" data-close autofocus>关闭</button></div><div class="review-map-frame" tabindex="0" aria-label="回顾图，可在放大后滚动查看"><img hidden></div><p class="review-map-copy" data-caption></p><p class="review-map-copy" role="status"></p>';
    document.body.appendChild(dialog);
    var frame = dialog.querySelector('.review-map-frame');
    var img = frame.querySelector('img');
    var zoom = dialog.querySelector('[data-zoom]');
    var status = dialog.querySelector('[role="status"]');
    img.alt = link.dataset.reviewAlt;
    dialog.querySelector('[data-caption]').textContent = link.dataset.reviewCaption;
    dialog.querySelector('[data-original]').href = link.href;
    link.setAttribute('aria-haspopup', 'dialog');
    function setZoom(enabled) {
      frame.classList.toggle('is-zoomed', enabled);
      zoom.textContent = enabled ? '适屏' : '放大';
      zoom.setAttribute('aria-pressed', String(enabled));
      if (!enabled) frame.scrollTo(0, 0);
    }
    img.addEventListener('load', function () {
      img.hidden = false;
      zoom.disabled = false;
      status.textContent = '';
    });
    img.addEventListener('error', function () {
      img.hidden = true;
      zoom.disabled = true;
      img.removeAttribute('src');
      status.textContent = '回顾图加载失败，可尝试打开原图。';
    });
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      if (!img.hasAttribute('src')) {
        status.textContent = '正在加载回顾图…';
        img.src = link.href;
      }
    });
    zoom.addEventListener('click', function () { setZoom(!frame.classList.contains('is-zoomed')); });
    dialog.querySelector('[data-close]').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('close', function () {
      setZoom(false);
      link.focus({ preventScroll: true });
    });
  }
  function renderContinueReading(candidates) {
    var section = document.getElementById('continueReading'); var list = document.getElementById('continueReadingList');
    if (!section || !list || !candidates.length) return;
    var links = candidates.map(function (candidate) {
      var post = candidate.post; var href = articleHref(post);
      if (!href || !Object.prototype.hasOwnProperty.call(RELATION_LABELS, candidate.relationType)) return null;
      var link = document.createElement('a');
      link.className = 'continue-reading-item'; link.href = href;
      link.setAttribute('data-analytics-source', 'continue_reading');
      link.dataset.relationType = candidate.relationType;
      link.append(textSpan('continue-reading-label', RELATION_LABELS[candidate.relationType]),
        textSpan('continue-reading-title', post.title), textSpan('continue-reading-date', post.date));
      return link;
    }).filter(Boolean);
    list.replaceChildren.apply(list, links); section.hidden = links.length === 0;
  }
  function renderPostNav(posts, slug) {
    var adjacent = adjacentPosts(posts, slug);
    [[adjacent.prev, 'navPrev', 'navPrevTitle'], [adjacent.next, 'navNext', 'navNextTitle']].forEach(function (entry) {
      var post = entry[0]; var link = document.getElementById(entry[1]); var title = document.getElementById(entry[2]);
      var href = articleHref(post);
      if (!href || !link || !title) return;
      link.href = href; link.style.display = 'flex'; link.dataset.analyticsSource = 'post_nav'; title.textContent = post.title;
    });
  }
  function referenceDescriptor(element) { return { tagName: element.tagName, id: element.id, className: element.className, text: element.textContent }; }
  function applyReferenceRoles(elements) {
    var roles = referencePresentationRoles(elements.map(referenceDescriptor));
    roles.forEach(function (role, index) {
      if (role) elements[index].classList.add(role);
    });
    return elements.filter(function (element, index) { return index > 0 && Boolean(roles[index]); });
  }
  function addReferenceDisclosure(heading, contentElements) {
    if (heading.querySelector('.reference-toggle')) return null;
    if (!heading.id) heading.id = 'references';
    var sourceCount = contentElements.reduce(function (count, element) { return count + element.querySelectorAll('a[href]').length; }, 0);
    var button = document.createElement('button'); button.type = 'button'; button.className = 'reference-toggle';
    var title = document.createElement('span'); title.className = 'reference-toggle-title'; title.textContent = REFERENCE_HEADING;
    var hint = document.createElement('span'); hint.className = 'reference-toggle-hint';
    button.appendChild(title); button.appendChild(hint); heading.textContent = ''; heading.appendChild(button);
    function setExpanded(expanded) {
      var copy = referenceDisclosureCopy(sourceCount, expanded);
      contentElements.forEach(function (element) { element.hidden = !copy.expanded; });
      button.setAttribute('aria-expanded', String(copy.expanded)); hint.textContent = copy.text;
    }
    button.addEventListener('click', function () { setExpanded(button.getAttribute('aria-expanded') !== 'true'); });
    setExpanded(shouldExpandReferenceForHash(location.hash, heading.id));
    return { headingId: heading.id, setExpanded: setExpanded };
  }
  function applyReferencePresentation() {
    var disclosures = [];
    document.querySelectorAll('.post-body .refs').forEach(function (section) {
      var heading = section.querySelector('h2');
      if (!heading || !isReferenceHeading(heading.textContent)) return;
      section.classList.add('reference-section');
      var legacyElements = Array.prototype.slice.call(section.children);
      var legacyDisclosure = addReferenceDisclosure(heading, applyReferenceRoles(legacyElements));
      if (legacyDisclosure) disclosures.push(legacyDisclosure);
    });
    document.querySelectorAll('.post-body > h2').forEach(function (heading) {
      if (!isReferenceHeading(heading.textContent) || (heading.parentElement && heading.parentElement.classList.contains('refs'))) return;
      var elements = [heading];
      var current = heading.nextElementSibling;
      while (current && !isReferenceTerminator(referenceDescriptor(current))) { elements.push(current); current = current.nextElementSibling; }
      heading.classList.add('reference-section');
      var directDisclosure = addReferenceDisclosure(heading, applyReferenceRoles(elements));
      if (directDisclosure) disclosures.push(directDisclosure);
    });
    if (disclosures.length && !document.documentElement.hasAttribute('data-reference-hash-listener')) {
      document.documentElement.setAttribute('data-reference-hash-listener', '');
      window.addEventListener('hashchange', function () {
        disclosures.forEach(function (disclosure) {
          if (shouldExpandReferenceForHash(location.hash, disclosure.headingId)) disclosure.setExpanded(true);
        });
      });
    }
  }
  function installReferencePresentationStyles() {
    if (document.getElementById('referencePresentationStyles')) return;
    var style = document.createElement('style'); style.id = 'referencePresentationStyles';
    style.textContent = [
      '.post-body .refs.reference-section{margin-top:2.5rem!important;padding-top:1.25rem!important;border-top:1px solid var(--border)!important}',
      '.post-body>h2.reference-section{margin:2.5rem 0 .75rem!important;padding:1.25rem 0 0!important;border-top:1px solid var(--border)!important;border-left:0!important}',
      '.post-body .reference-section .reference-heading,.post-body>h2.reference-heading{padding-left:0!important;border-left:0!important;color:var(--text-2)!important;font-size:.8125rem!important;font-weight:600!important;line-height:1.4!important;letter-spacing:.06em;text-transform:uppercase;margin:0 0 .75rem!important}',
      '.post-body .reference-section .reference-group,.post-body>.reference-group{color:var(--text-2)!important;font-size:.75rem!important;font-weight:600!important;line-height:1.4!important;margin:.875rem 0 .5rem!important}',
      '.post-body .reference-section .reference-list,.post-body>.reference-list{margin:0 0 1rem!important;padding-left:0!important;list-style:none!important}',
      '.post-body .reference-section .reference-list li,.post-body>.reference-list li{color:var(--text-2)!important;font-size:.75rem!important;line-height:1.6!important;margin-bottom:.375rem!important}',
      '.post-body .reference-section .reference-copy,.post-body>.reference-copy{color:var(--text-2)!important;font-size:.75rem!important;line-height:1.6!important;margin:0 0 1rem!important}',
      '.post-body .reference-section .reference-note,.post-body>.reference-note{color:var(--text-2)!important;font-size:.75rem!important;line-height:1.6!important;margin:.875rem 0 0!important;padding-top:.625rem!important;border-top:1px solid var(--border)!important}',
      '.post-body .reference-section a,.post-body>.reference-list a,.post-body>.reference-copy a,.post-body>.reference-note a{color:var(--text-2)!important;text-decoration:none!important}',
      '.post-body .reference-section a:hover,.post-body>.reference-list a:hover,.post-body>.reference-copy a:hover,.post-body>.reference-note a:hover{color:var(--clay)!important;text-decoration:underline!important;text-underline-offset:.16em}',
      '.reference-toggle{display:inline-flex;align-items:baseline;gap:0;padding:0;border:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;text-transform:inherit;cursor:pointer}',
      '.reference-toggle-hint{color:var(--text-2);font-size:.6875rem;font-weight:500;letter-spacing:0;text-transform:none;white-space:nowrap}.reference-toggle-hint:before{content:"·";margin:0 .45rem}',
      '.reference-toggle:hover .reference-toggle-title{color:var(--clay)}.reference-toggle:focus-visible{outline:2px solid var(--clay);outline-offset:3px;border-radius:3px}'
    ].join('');
    document.head.appendChild(style);
  }
  function adjacentPosts(posts, slug) {
    var sorted = posts.slice().sort(dateCompare); var index = sorted.findIndex(function (post) { return post.slug === slug; });
    return { prev: index > 0 ? sorted[index - 1] : null, next: index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : null };
  }
  function installStyles() {
    if (document.getElementById('continueReadingStyles')) return;
    var style = document.createElement('style'); style.id = 'continueReadingStyles';
    style.textContent = '.top-bar{top:0;display:flex;align-items:center;gap:.75rem}.share-card-link{display:inline-flex;align-items:center;min-height:44px;margin-left:auto;padding:.32rem .62rem;border:1px solid var(--border);border-radius:999px;background:var(--bg-subtle);color:var(--text-2);font-size:.75rem;line-height:1.2;text-decoration:none}.share-card-link:hover{border-color:var(--clay);color:var(--clay)}.share-card-link:focus-visible{outline:2px solid var(--clay);outline-offset:3px}.post-reading-meta{color:var(--text-3);font-size:13px;white-space:nowrap}.post-reading-meta:before{content:"·";margin-right:10px}.continue-reading{margin-top:2.5rem;padding-top:1.5rem;border-top:1px solid var(--border)}.continue-reading-heading{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-2);margin:0 0 1rem}.continue-reading-item{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.4rem .75rem;align-items:baseline;padding:.55rem 0;text-decoration:none}.continue-reading-label{font-size:.72rem;color:var(--clay);white-space:nowrap}.continue-reading-title{font-size:.9rem;color:var(--text-1)}.continue-reading-date{font-size:.75rem;color:var(--text-2);white-space:nowrap}.continue-reading-item:hover .continue-reading-title,.continue-reading-item:focus-visible .continue-reading-title{color:var(--clay)}.continue-reading-item:focus-visible{outline:2px solid var(--clay);outline-offset:3px;border-radius:3px}@media(max-width:600px){.share-card-link{font-size:.6875rem}.continue-reading-item{grid-template-columns:1fr auto;gap:.25rem .55rem}.continue-reading-label{grid-column:1/-1}.continue-reading-title{min-width:0}}';
    // Let the mobile grid cell shrink. Detail SVGs can scroll inside their figure; an opening SVG fits the reading width.
    // The first direct figure is the opening image; keep it fully visible instead of applying the 800px detail-diagram minimum.
    style.textContent += '@media(max-width:800px){.two-col>main{min-width:0}}@media(max-width:700px){.post-body .post-figure{overflow-x:auto;-webkit-overflow-scrolling:touch}.post-body .post-figure img[src$=".svg"]{min-width:800px;max-width:none}.post-body > .post-figure:first-child img[src$=".svg"]{min-width:0;max-width:100%;width:100%;height:auto}}';
    document.head.appendChild(style);
  }
  function initializeNavigation() {
    var slug = currentSlug(); if (!slug || !window.fetch) return;
    fetch('../data/posts-meta.json').then(function (response) { if (!response.ok) throw new Error('文章索引请求失败'); return response.json(); }).then(function (data) {
      var posts = Array.isArray(data.posts) ? data.posts.filter(function (post) { return articleHref(post) !== null; }) : [];
      var current = posts.find(function (post) { return post.slug === slug; }); if (!current) return;
      renderTags(current); renderShareCardLink(current); renderContinueReading(selectContinueReading(posts, slug, bodyLinkedSlugs(posts))); renderPostNav(posts, slug);
    }).catch(showMetadataFallback);
  }
  function boot() { loadArticleLinkStyles(); applyTheme(); installStyles(); installReferencePresentationStyles(); document.addEventListener('DOMContentLoaded', function () { window.setTimeout(function () { applyTheme(); applyReferencePresentation(); renderReadingMeta(); initializeReviewMap(); initializeNavigation(); }, 0); }); }
  return { articleHref: articleHref, RELATION_LABELS: RELATION_LABELS, explicitCandidates: explicitCandidates, selectContinueReading: selectContinueReading, relationLabel: relationLabel, adjacentPosts: adjacentPosts, shareCardHref: shareCardHref, readingUnitsFromText: readingUnitsFromText, formatReadingMeta: formatReadingMeta, readingTextFromNodes: readingTextFromNodes, renderReadingMeta: renderReadingMeta, isReferenceHeading: isReferenceHeading, referencePresentationRoles: referencePresentationRoles, referenceDisclosureCopy: referenceDisclosureCopy, shouldExpandReferenceForHash: shouldExpandReferenceForHash, boot: boot };
});
