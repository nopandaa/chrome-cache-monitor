// --- State ---
let allRequests = [];
let currentTab = null;

// --- Init ---
document.addEventListener('DOMContentLoaded', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab;

  await I18n.init();
  I18n.applyToDOM();

  loadRequests();
  loadStorageInfo();
  setupTabs();
  setupFilters();
  setupActions();
  setupTools();
  setupGuide();
  setupLangSwitcher();

  // Listen for real-time updates
  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === 'NEW_REQUEST') {
      if (message.data.tabId === currentTab?.id) {
        allRequests.unshift(message.data);
        updateStats(message.stats);
        renderRequests();
        updateOverview();
      }
    }
    if (message.type === 'LANG_CHANGED') {
      I18n._lang = message.lang;
      I18n._strings = message.lang === 'id' ? ID : EN;
      I18n.applyToDOM();
      renderRequests();
      updateOverview();
    }
  });
});

// --- Language Switcher ---
function setupLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      await I18n.setLang(btn.dataset.lang);
      I18n.applyToDOM();
      renderRequests();
      updateOverview();
    });
  });
}

// --- Data Loading ---
function loadRequests() {
  chrome.runtime.sendMessage(
    { type: 'GET_REQUESTS', tabId: currentTab?.id },
    (response) => {
      if (response) {
        allRequests = response.requests || [];
        updateStats(response.stats);
        renderRequests();
        updateOverview();
      }
    }
  );
}

// --- Stats ---
function updateStats(stats) {
  const tabRequests = allRequests;
  const total = tabRequests.length;
  const cached = tabRequests.filter(r => r.analysis?.fromCache).length;
  const network = total - cached;
  const errors = tabRequests.filter(r => r.statusCode === 0 || r.statusCode >= 500).length;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-cached').textContent = cached;
  document.getElementById('stat-network').textContent = network;
  document.getElementById('stat-errors').textContent = errors;

  const ratio = total > 0 ? Math.round((cached / total) * 100) : 0;
  document.getElementById('ratio-fill').style.width = ratio + '%';
  document.getElementById('ratio-text').textContent = ratio + '%';
}

// --- Overview ---
function updateOverview() {
  const issueMap = {};
  allRequests.forEach(r => {
    (r.analysis?.issues || []).forEach(issue => {
      const key = issue.severity + ':' + issue.message;
      if (!issueMap[key]) {
        issueMap[key] = { ...issue, count: 0 };
      }
      issueMap[key].count++;
    });
  });

  const issueList = document.getElementById('issues-list');
  const issues = Object.values(issueMap).sort((a, b) => b.count - a.count);
  if (issues.length === 0) {
    issueList.innerHTML = `<div class="empty-state">${escapeHtml(I18n.t('noIssues'))}</div>`;
  } else {
    issueList.innerHTML = issues.slice(0, 10).map(i => `
      <div class="issue-item ${i.severity}">
        <span class="issue-count">${i.count}</span>
        <span class="issue-message">${escapeHtml(i.message)}</span>
      </div>
    `).join('');
  }

  const uncachedMap = {};
  allRequests
    .filter(r => !r.analysis?.fromCache && r.statusCode > 0)
    .forEach(r => {
      const url = shortenUrl(r.url);
      uncachedMap[url] = (uncachedMap[url] || 0) + 1;
    });

  const uncachedList = document.getElementById('uncached-list');
  const uncached = Object.entries(uncachedMap).sort((a, b) => b[1] - a[1]);
  if (uncached.length === 0) {
    uncachedList.innerHTML = `<div class="empty-state">${escapeHtml(I18n.t('noData'))}</div>`;
  } else {
    uncachedList.innerHTML = uncached.slice(0, 8).map(([url, count]) => `
      <div class="resource-item">
        <span class="resource-url" title="${escapeHtml(url)}">${escapeHtml(url)}</span>
        <span class="resource-count">${count}x</span>
      </div>
    `).join('');
  }
}

// --- Requests ---
function renderRequests() {
  const urlFilter = document.getElementById('filter-url').value.toLowerCase();
  const typeFilter = document.getElementById('filter-type').value;
  const cacheFilter = document.getElementById('filter-cache').value;

  let filtered = allRequests;

  if (urlFilter) {
    filtered = filtered.filter(r => r.url.toLowerCase().includes(urlFilter));
  }
  if (typeFilter) {
    filtered = filtered.filter(r => r.type === typeFilter);
  }
  if (cacheFilter === 'cached') {
    filtered = filtered.filter(r => r.analysis?.fromCache);
  } else if (cacheFilter === 'network') {
    filtered = filtered.filter(r => !r.analysis?.fromCache);
  }

  const list = document.getElementById('request-list');
  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty-state">${escapeHtml(I18n.t('noMatch'))}</div>`;
    return;
  }

  list.innerHTML = filtered.slice(0, 100).map(r => {
    const hasError = r.analysis?.issues?.some(i => i.severity === 'error');
    const hasWarning = r.analysis?.issues?.some(i => i.severity === 'warning');
    const fromCache = r.analysis?.fromCache;

    let itemClass = 'request-item';
    if (hasError) itemClass += ' has-error';
    else if (hasWarning) itemClass += ' has-warning';
    else if (fromCache) itemClass += ' from-cache';
    else itemClass += ' from-network';

    const statusClass = r.statusCode === 0 ? 's0'
      : r.statusCode < 300 ? 's2xx'
      : r.statusCode < 400 ? 's3xx'
      : r.statusCode < 500 ? 's4xx' : 's5xx';

    const typeLabel = getTypeLabel(r.type);

    return `
      <div class="${itemClass}" data-id="${r.id}">
        <span class="request-status ${statusClass}">${r.statusCode || 'ERR'}</span>
        <span class="request-type">${typeLabel}</span>
        <span class="request-url" title="${escapeHtml(r.url)}">${escapeHtml(shortenUrl(r.url))}</span>
        <span class="request-cache-badge ${fromCache ? 'badge-cached' : 'badge-network'}">${fromCache ? 'cache' : 'net'}</span>
      </div>
    `;
  }).join('');

  list.querySelectorAll('.request-item').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.id;
      const req = allRequests.find(r => r.id === id);
      if (req) showRequestDetail(req);
    });
  });
}

function showRequestDetail(req) {
  const modal = document.getElementById('request-detail');
  const body = document.getElementById('detail-body');
  const h = req.cacheHeaders || {};
  const t = I18n.t.bind(I18n);

  body.innerHTML = `
    <div class="detail-section">
      <h4>${t('general')}</h4>
      <div class="detail-row"><span class="detail-key">${t('url')}</span><span class="detail-value">${escapeHtml(req.url)}</span></div>
      <div class="detail-row"><span class="detail-key">${t('method')}</span><span class="detail-value">${req.method}</span></div>
      <div class="detail-row"><span class="detail-key">${t('status')}</span><span class="detail-value">${req.statusCode || t('error')}</span></div>
      <div class="detail-row"><span class="detail-key">${t('type')}</span><span class="detail-value">${req.type}</span></div>
      <div class="detail-row"><span class="detail-key">${t('fromCache')}</span><span class="detail-value ${req.analysis?.fromCache ? 'good' : ''}">${req.analysis?.fromCache ? t('yes') : t('no')}</span></div>
      <div class="detail-row"><span class="detail-key">${t('time')}</span><span class="detail-value">${new Date(req.timestamp).toLocaleTimeString()}</span></div>
    </div>

    <div class="detail-section">
      <h4>${t('cacheHeaders')}</h4>
      <div class="detail-row"><span class="detail-key">Cache-Control</span><span class="detail-value ${!h.cacheControl ? 'warn' : ''}">${h.cacheControl || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">ETag</span><span class="detail-value">${h.etag || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">Last-Modified</span><span class="detail-value">${h.lastModified || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">Expires</span><span class="detail-value">${h.expires || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">Age</span><span class="detail-value">${h.age || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">Vary</span><span class="detail-value">${h.vary || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">X-Cache</span><span class="detail-value">${h.xCache || t('notSet')}</span></div>
      <div class="detail-row"><span class="detail-key">CF-Cache-Status</span><span class="detail-value">${h.cfCacheStatus || t('notSet')}</span></div>
    </div>

    ${(req.analysis?.issues || []).length > 0 ? `
    <div class="detail-section">
      <h4>${t('issues')}</h4>
      ${req.analysis.issues.map(i => `
        <div class="issue-item ${i.severity}">
          <span class="issue-message">${escapeHtml(i.message)}</span>
        </div>
      `).join('')}
    </div>
    ` : ''}

    <div class="detail-section">
      <h4>${t('allResponseHeaders')}</h4>
      ${(req.responseHeaders || []).map(h => `
        <div class="detail-row">
          <span class="detail-key">${escapeHtml(h.name)}</span>
          <span class="detail-value">${escapeHtml(h.value)}</span>
        </div>
      `).join('')}
    </div>
  `;

  modal.style.display = 'block';
}

// --- Storage ---
async function loadStorageInfo() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab) return;

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: async () => {
        const info = {};
        try {
          let lsSize = 0;
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            lsSize += key.length + localStorage.getItem(key).length;
          }
          info.localStorage = { count: localStorage.length, size: lsSize * 2 };
        } catch (e) {
          info.localStorage = { count: 0, size: 0, error: e.message };
        }
        try {
          let ssSize = 0;
          for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            ssSize += key.length + sessionStorage.getItem(key).length;
          }
          info.sessionStorage = { count: sessionStorage.length, size: ssSize * 2 };
        } catch (e) {
          info.sessionStorage = { count: 0, size: 0, error: e.message };
        }
        if (navigator.storage && navigator.storage.estimate) {
          const estimate = await navigator.storage.estimate();
          info.storageEstimate = { usage: estimate.usage || 0, quota: estimate.quota || 0 };
        }
        if (typeof caches !== 'undefined') {
          try {
            const cacheNames = await caches.keys();
            const cacheDetails = [];
            for (const name of cacheNames) {
              const cache = await caches.open(name);
              const keys = await cache.keys();
              cacheDetails.push({ name, count: keys.length });
            }
            info.cacheAPI = cacheDetails;
          } catch (e) { info.cacheAPI = []; }
        }
        if (navigator.serviceWorker) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          info.serviceWorkers = registrations.map(r => ({
            scope: r.scope, active: !!r.active, waiting: !!r.waiting, installing: !!r.installing,
          }));
        }
        return info;
      },
    });

    if (results && results[0]?.result) {
      renderStorageInfo(results[0].result);
    }
  } catch (e) {
    document.getElementById('storage-info').innerHTML = `
      <div class="storage-item"><span class="storage-label">${escapeHtml(I18n.t('storageError'))}</span></div>
    `;
  }
}

function renderStorageInfo(info) {
  const container = document.getElementById('storage-info');
  const items = [];
  const t = I18n.t.bind(I18n);

  if (info.storageEstimate) {
    const usageMB = (info.storageEstimate.usage / 1024 / 1024).toFixed(2);
    const quotaMB = (info.storageEstimate.quota / 1024 / 1024).toFixed(0);
    const pct = info.storageEstimate.quota > 0
      ? ((info.storageEstimate.usage / info.storageEstimate.quota) * 100).toFixed(1) : 0;
    items.push(`
      <div class="storage-item">
        <div style="width:100%">
          <div style="display:flex;justify-content:space-between">
            <span class="storage-label">${t('totalStorage')}</span>
            <span class="storage-value">${usageMB} MB / ${quotaMB} MB</span>
          </div>
          <div class="storage-bar"><div class="storage-bar-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
    `);
  }

  items.push(`
    <div class="storage-item">
      <span class="storage-label">localStorage</span>
      <span class="storage-value">${info.localStorage?.count || 0} items (${formatBytes(info.localStorage?.size || 0)})</span>
    </div>
  `);
  items.push(`
    <div class="storage-item">
      <span class="storage-label">sessionStorage</span>
      <span class="storage-value">${info.sessionStorage?.count || 0} items (${formatBytes(info.sessionStorage?.size || 0)})</span>
    </div>
  `);

  container.innerHTML = items.join('');

  const cacheList = document.getElementById('cache-storage-list');
  if (info.cacheAPI && info.cacheAPI.length > 0) {
    cacheList.innerHTML = info.cacheAPI.map(c => `
      <div class="cache-entry">
        <span class="cache-name">${escapeHtml(c.name)}</span>
        <span class="cache-count"> - ${c.count} ${t('entries')}</span>
      </div>
    `).join('');
  } else {
    cacheList.innerHTML = `<div class="empty-state">${escapeHtml(t('noCacheEntries'))}</div>`;
  }
}

// --- Tabs ---
function setupTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
      if (tab.dataset.tab === 'storage') loadStorageInfo();
    });
  });
}

// --- Filters ---
function setupFilters() {
  document.getElementById('filter-url').addEventListener('input', renderRequests);
  document.getElementById('filter-type').addEventListener('change', renderRequests);
  document.getElementById('filter-cache').addEventListener('change', renderRequests);
}

// --- Actions ---
function setupActions() {
  document.getElementById('btn-toggle-recording').addEventListener('click', () => {
    chrome.runtime.sendMessage({ type: 'TOGGLE_RECORDING' }, (res) => {
      const icon = document.getElementById('record-icon');
      icon.className = 'dot ' + (res.isRecording ? 'recording' : 'paused');
    });
  });

  document.getElementById('btn-clear').addEventListener('click', () => {
    chrome.runtime.sendMessage({ type: 'CLEAR_LOG' }, () => {
      allRequests = [];
      updateStats({});
      renderRequests();
      updateOverview();
    });
  });

  document.getElementById('btn-export').addEventListener('click', exportReport);

  document.getElementById('btn-close-detail').addEventListener('click', () => {
    document.getElementById('request-detail').style.display = 'none';
  });

  chrome.runtime.sendMessage({ type: 'GET_RECORDING_STATE' }, (res) => {
    if (res) {
      const icon = document.getElementById('record-icon');
      icon.className = 'dot ' + (res.isRecording ? 'recording' : 'paused');
    }
  });
}

// --- Tools ---
function setupTools() {
  const output = document.getElementById('tool-output');
  const outputText = document.getElementById('tool-output-text');

  function showOutput(text) {
    output.style.display = 'block';
    outputText.textContent = text;
  }

  document.getElementById('btn-clear-browser-cache').addEventListener('click', () => {
    if (confirm(I18n.t('confirmClearCache'))) {
      chrome.runtime.sendMessage({ type: 'CLEAR_BROWSER_CACHE' }, () => {
        showOutput(I18n.t('cacheClearedSuccess'));
      });
    }
  });

  document.getElementById('btn-clear-site-data').addEventListener('click', async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: async () => {
          localStorage.clear();
          sessionStorage.clear();
          if (typeof caches !== 'undefined') {
            const names = await caches.keys();
            await Promise.all(names.map(n => caches.delete(n)));
          }
        },
      });
      showOutput(I18n.t('siteDataCleared'));
      loadStorageInfo();
    } catch (e) {
      showOutput('Error: ' + e.message);
    }
  });

  document.getElementById('btn-unregister-sw').addEventListener('click', async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: async () => {
          const registrations = await navigator.serviceWorker.getRegistrations();
          let count = 0;
          for (const reg of registrations) { await reg.unregister(); count++; }
          return count;
        },
      });
      const count = results[0]?.result || 0;
      showOutput(I18n.t('unregisteredSW').replace('{count}', count));
    } catch (e) {
      showOutput('Error: ' + e.message);
    }
  });

  document.getElementById('btn-check-sw').addEventListener('click', async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: async () => {
          const registrations = await navigator.serviceWorker.getRegistrations();
          if (registrations.length === 0) return '__NO_SW__';
          return registrations.map(r => {
            const state = r.active ? 'active' : r.waiting ? 'waiting' : r.installing ? 'installing' : 'unknown';
            return `Scope: ${r.scope}\nState: ${state}\nScript: ${r.active?.scriptURL || 'N/A'}`;
          }).join('\n---\n');
        },
      });
      const result = results[0]?.result;
      showOutput(result === '__NO_SW__' ? I18n.t('noSWRegistered') : (result || I18n.t('noSWRegistered')));
    } catch (e) {
      showOutput('Error: ' + e.message);
    }
  });

  document.getElementById('btn-hard-reload').addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => location.reload(),
    });
    showOutput(I18n.t('hardReloadTriggered'));
  });
}

// --- Export ---
function exportReport() {
  const tabRequests = allRequests;
  const total = tabRequests.length;
  const cached = tabRequests.filter(r => r.analysis?.fromCache).length;
  const errors = tabRequests.filter(r => r.statusCode === 0 || r.statusCode >= 500).length;

  const issueMap = {};
  tabRequests.forEach(r => {
    (r.analysis?.issues || []).forEach(issue => {
      const key = issue.severity + ':' + issue.message;
      if (!issueMap[key]) issueMap[key] = { ...issue, count: 0, urls: [] };
      issueMap[key].count++;
      if (issueMap[key].urls.length < 5) issueMap[key].urls.push(r.url);
    });
  });

  const report = {
    exportedAt: new Date().toISOString(),
    url: currentTab?.url || 'Unknown',
    summary: {
      totalRequests: total,
      cachedRequests: cached,
      networkRequests: total - cached,
      errorRequests: errors,
      cacheHitRatio: total > 0 ? ((cached / total) * 100).toFixed(1) + '%' : '0%',
    },
    issues: Object.values(issueMap).sort((a, b) => b.count - a.count),
    requests: tabRequests.map(r => ({
      url: r.url, method: r.method, status: r.statusCode, type: r.type,
      fromCache: r.analysis?.fromCache || false,
      cacheControl: r.cacheHeaders?.cacheControl || null,
      etag: r.cacheHeaders?.etag || null,
      issues: r.analysis?.issues || [],
      timestamp: r.timestamp,
    })),
  };

  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cache-report-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// --- Utilities ---
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function shortenUrl(url) {
  try { const u = new URL(url); return u.pathname + u.search; } catch { return url; }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function getTypeLabel(type) {
  const map = {
    xmlhttprequest: 'XHR', stylesheet: 'CSS', script: 'JS', image: 'IMG',
    font: 'Font', document: 'Doc', media: 'Media', websocket: 'WS',
    fetch: 'Fetch', other: 'Other', main_frame: 'Doc', sub_frame: 'Frame',
  };
  return map[type] || type?.slice(0, 4) || '?';
}

// --- Guide Accordion ---
function setupGuide() {
  document.querySelectorAll('.guide-header').forEach(header => {
    header.addEventListener('click', () => {
      const section = header.parentElement;
      const wasOpen = section.classList.contains('open');
      document.querySelectorAll('.guide-section').forEach(s => s.classList.remove('open'));
      if (!wasOpen) section.classList.add('open');
    });
  });
}
