let allRequests = [];
let selectedId = null;
const tabId = chrome.devtools.inspectedWindow.tabId;

// Init i18n
(async () => {
  await I18n.init();
  applyPanelLang();
})();

function applyPanelLang() {
  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.style.background = btn.dataset.lang === I18n.lang ? '#e94560' : 'rgba(255,255,255,0.04)';
    btn.style.color = btn.dataset.lang === I18n.lang ? '#fff' : '#667';
  });

  // Render help content
  renderHelpContent();
}

function renderHelpContent() {
  const t = I18n.t.bind(I18n);
  const body = document.getElementById('help-body-content');
  if (!body) return;

  body.innerHTML = `
    <div class="help-section">
      <h3>${t('helpReadingTable')}</h3>
      <table class="help-table">
        <tr><td><strong>Status</strong></td><td>${t('helpStatusDesc')}</td></tr>
        <tr><td><strong>Type</strong></td><td>${t('helpTypeDesc')}</td></tr>
        <tr><td><strong>URL</strong></td><td>${t('helpUrlDesc')}</td></tr>
        <tr><td><strong>Cache</strong></td><td>${t('helpCacheDesc')}</td></tr>
        <tr><td><strong>Cache-Control</strong></td><td>${t('helpCCDesc')}</td></tr>
        <tr><td><strong>Issues</strong></td><td>${t('helpIssuesDesc')}</td></tr>
      </table>
    </div>
    <div class="help-section">
      <h3>${t('helpLeftBorder')}</h3>
      <table class="help-table">
        <tr><td><span style="color:#27ae60;font-size:16px">&#9632;</span> ${I18n.lang === 'id' ? 'Hijau' : 'Green'}</td><td>${t('helpGreen')}</td></tr>
        <tr><td><span style="color:#3498db;font-size:16px">&#9632;</span> ${I18n.lang === 'id' ? 'Biru' : 'Blue'}</td><td>${t('helpBlue')}</td></tr>
        <tr><td><span style="color:#e07c24;font-size:16px">&#9632;</span> ${I18n.lang === 'id' ? 'Kuning' : 'Yellow'}</td><td>${t('helpYellow')}</td></tr>
      </table>
    </div>
    <div class="help-section">
      <h3>${t('helpCCDirectives')}</h3>
      <table class="help-table">
        <tr><td><code>max-age=N</code></td><td>${t('helpMaxAge')}</td></tr>
        <tr><td><code>no-cache</code></td><td>${t('helpNoCache')}</td></tr>
        <tr><td><code>no-store</code></td><td>${t('helpNoStore')}</td></tr>
        <tr><td><code>public</code></td><td>${t('helpPublic')}</td></tr>
        <tr><td><code>private</code></td><td>${t('helpPrivate')}</td></tr>
        <tr><td><code>must-revalidate</code></td><td>${t('helpMustRevalidate')}</td></tr>
      </table>
    </div>
    <div class="help-section">
      <h3>${t('helpDetailPanel')}</h3>
      <p>${t('helpDetailPanelDesc')}</p>
      <ul>
        <li><strong>General</strong> - ${t('helpDetailGeneral')}</li>
        <li><strong>Cache Headers</strong> - ${t('helpDetailCache')}</li>
        <li><strong>Issues</strong> - ${t('helpDetailIssues')}</li>
        <li><strong>All Response Headers</strong> - ${t('helpDetailHeaders')}</li>
      </ul>
    </div>
    <div class="help-section">
      <h3>${t('helpCDNStatus')}</h3>
      <table class="help-table">
        <tr><td><code>HIT</code></td><td>${t('helpHit')}</td></tr>
        <tr><td><code>MISS</code></td><td>${t('helpMiss')}</td></tr>
        <tr><td><code>DYNAMIC</code></td><td>${t('helpDynamic')}</td></tr>
        <tr><td><code>BYPASS</code></td><td>${t('helpBypass')}</td></tr>
      </table>
    </div>
    <div class="help-section">
      <h3>${t('helpDebuggingTips')}</h3>
      <ul>
        <li>${t('helpTip1')}</li>
        <li>${t('helpTip2')}</li>
        <li>${t('helpTip3')}</li>
        <li>${t('helpTip4')}</li>
      </ul>
    </div>
  `;

  // Update help title
  const helpTitle = document.querySelector('.help-header h2');
  if (helpTitle) helpTitle.textContent = t('devtoolsHelpTitle');
}

// Load existing requests
chrome.runtime.sendMessage({ type: 'GET_REQUESTS', tabId }, (res) => {
  if (res) {
    allRequests = res.requests || [];
    render();
    updateStats();
  }
});

// Real-time updates
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'NEW_REQUEST' && msg.data.tabId === tabId) {
    allRequests.unshift(msg.data);
    render();
    updateStats();
  }
  if (msg.type === 'LANG_CHANGED') {
    I18n._lang = msg.lang;
    I18n._strings = msg.lang === 'id' ? ID : EN;
    applyPanelLang();
  }
});

// Controls
document.getElementById('btn-record').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'TOGGLE_RECORDING' }, (res) => {
    document.getElementById('btn-record').style.color = res.isRecording ? '#e94560' : '#666';
  });
});

document.getElementById('btn-clear').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'CLEAR_LOG' }, () => {
    allRequests = [];
    render();
    updateStats();
    document.getElementById('detail-pane').classList.remove('open');
  });
});

document.getElementById('filter').addEventListener('input', render);

document.getElementById('btn-help').addEventListener('click', () => {
  renderHelpContent();
  document.getElementById('help-overlay').style.display = 'flex';
});

document.getElementById('btn-close-help').addEventListener('click', () => {
  document.getElementById('help-overlay').style.display = 'none';
});

document.getElementById('help-overlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('help-overlay')) {
    document.getElementById('help-overlay').style.display = 'none';
  }
});

// Lang switcher
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    await I18n.setLang(btn.dataset.lang);
    applyPanelLang();
  });
});

document.getElementById('btn-export').addEventListener('click', () => {
  const report = {
    exportedAt: new Date().toISOString(),
    tabId,
    summary: getStats(),
    requests: allRequests.map(r => ({
      url: r.url, method: r.method, status: r.statusCode, type: r.type,
      fromCache: r.analysis?.fromCache || false,
      cacheControl: r.cacheHeaders?.cacheControl || null,
      issues: r.analysis?.issues || [],
      timestamp: r.timestamp,
    })),
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cache-report-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

function getStats() {
  const total = allRequests.length;
  const cached = allRequests.filter(r => r.analysis?.fromCache).length;
  const errors = allRequests.filter(r => r.statusCode === 0 || r.statusCode >= 500).length;
  return { total, cached, network: total - cached, errors, ratio: total > 0 ? ((cached / total) * 100).toFixed(1) : '0' };
}

function updateStats() {
  const s = getStats();
  document.getElementById('s-total').textContent = s.total;
  document.getElementById('s-cached').textContent = s.cached;
  document.getElementById('s-network').textContent = s.network;
  document.getElementById('s-errors').textContent = s.errors;
  document.getElementById('s-ratio').textContent = s.ratio + '%';
}

function render() {
  const filter = document.getElementById('filter').value.toLowerCase();
  const filtered = filter
    ? allRequests.filter(r => r.url.toLowerCase().includes(filter))
    : allRequests;

  const tbody = document.getElementById('tbody');
  tbody.innerHTML = filtered.slice(0, 500).map(r => {
    const fromCache = r.analysis?.fromCache;
    const issues = r.analysis?.issues || [];
    const statusClass = r.statusCode === 0 ? 'status-5xx'
      : r.statusCode < 300 ? 'status-2xx'
      : r.statusCode < 400 ? 'status-3xx'
      : r.statusCode < 500 ? 'status-4xx' : 'status-5xx';

    let rowClass = fromCache ? 'from-cache' : 'from-network';
    if (issues.some(i => i.severity === 'error' || i.severity === 'warning')) rowClass = 'has-issues';
    if (r.id === selectedId) rowClass += ' selected';

    const typeMap = { xmlhttprequest: 'XHR', stylesheet: 'CSS', script: 'JS', image: 'IMG', font: 'Font', document: 'Doc', fetch: 'Fetch' };
    const typeLabel = typeMap[r.type] || r.type || '?';

    return `<tr class="${rowClass}" data-id="${r.id}">
      <td class="${statusClass}">${r.statusCode || 'ERR'}</td>
      <td>${typeLabel}</td>
      <td title="${esc(r.url)}">${esc(shorten(r.url))}</td>
      <td><span class="badge ${fromCache ? 'badge-cached' : 'badge-network'}">${fromCache ? 'CACHE' : 'NET'}</span></td>
      <td style="color:#8899aa;font-size:10px">${esc(r.cacheHeaders?.cacheControl || '-')}</td>
      <td>${issues.length > 0 ? `<span style="color:#e07c24">${issues.length}</span>` : '-'}</td>
    </tr>`;
  }).join('');

  tbody.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', () => {
      selectedId = tr.dataset.id;
      const req = allRequests.find(r => r.id === selectedId);
      if (req) showDetail(req);
      render();
    });
  });
}

function showDetail(r) {
  const pane = document.getElementById('detail-pane');
  const h = r.cacheHeaders || {};
  const issues = r.analysis?.issues || [];
  const t = I18n.t.bind(I18n);

  pane.innerHTML = `
    <h3>${t('requestDetails')}</h3>
    <h4>${t('general')}</h4>
    <div class="detail-row"><span class="detail-key">${t('url')}</span><span class="detail-val">${esc(r.url)}</span></div>
    <div class="detail-row"><span class="detail-key">${t('method')}</span><span class="detail-val">${r.method}</span></div>
    <div class="detail-row"><span class="detail-key">${t('status')}</span><span class="detail-val">${r.statusCode || t('error')}</span></div>
    <div class="detail-row"><span class="detail-key">${t('type')}</span><span class="detail-val">${r.type}</span></div>
    <div class="detail-row"><span class="detail-key">${t('fromCache')}</span><span class="detail-val ${r.analysis?.fromCache ? 'good' : ''}">${r.analysis?.fromCache ? t('yes') : t('no')}</span></div>
    <div class="detail-row"><span class="detail-key">${t('time')}</span><span class="detail-val">${new Date(r.timestamp).toLocaleTimeString()}</span></div>

    <h4>${t('cacheHeaders')}</h4>
    <div class="detail-row"><span class="detail-key">Cache-Control</span><span class="detail-val ${!h.cacheControl ? 'warn' : ''}">${h.cacheControl || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">ETag</span><span class="detail-val">${h.etag || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">Last-Modified</span><span class="detail-val">${h.lastModified || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">Expires</span><span class="detail-val">${h.expires || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">Age</span><span class="detail-val">${h.age || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">Vary</span><span class="detail-val">${h.vary || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">X-Cache</span><span class="detail-val">${h.xCache || t('notSet')}</span></div>
    <div class="detail-row"><span class="detail-key">CF-Cache-Status</span><span class="detail-val">${h.cfCacheStatus || t('notSet')}</span></div>

    ${issues.length > 0 ? `<h4>${t('issues')} (${issues.length})</h4>${issues.map(i =>
      `<div class="issue-badge ${i.severity}">${esc(i.message)}</div>`
    ).join('<br>')}` : ''}

    <h4>${t('allResponseHeaders')}</h4>
    ${(r.responseHeaders || []).map(h =>
      `<div class="detail-row"><span class="detail-key">${esc(h.name)}</span><span class="detail-val">${esc(h.value)}</span></div>`
    ).join('')}
  `;

  pane.classList.add('open');
}

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str || '';
  return d.innerHTML;
}

function shorten(url) {
  try { const u = new URL(url); return u.pathname + u.search; } catch { return url; }
}
