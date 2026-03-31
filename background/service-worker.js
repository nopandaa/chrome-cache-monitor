const MAX_REQUESTS = 500;
let requestLog = [];
let stats = { total: 0, cached: 0, network: 0, errors: 0 };
let isRecording = true;

function parseCacheHeaders(headers) {
  const result = {
    cacheControl: null,
    etag: null,
    lastModified: null,
    expires: null,
    age: null,
    vary: null,
    pragma: null,
    xCache: null,
    cfCacheStatus: null,
  };

  for (const header of headers) {
    const name = header.name.toLowerCase();
    switch (name) {
      case 'cache-control': result.cacheControl = header.value; break;
      case 'etag': result.etag = header.value; break;
      case 'last-modified': result.lastModified = header.value; break;
      case 'expires': result.expires = header.value; break;
      case 'age': result.age = header.value; break;
      case 'vary': result.vary = header.value; break;
      case 'pragma': result.pragma = header.value; break;
      case 'x-cache': result.xCache = header.value; break;
      case 'cf-cache-status': result.cfCacheStatus = header.value; break;
    }
  }

  return result;
}

function analyzeCacheStatus(entry) {
  const h = entry.cacheHeaders;
  const issues = [];

  // Determine if served from cache
  let fromCache = false;
  if (entry.fromCache) {
    fromCache = true;
  } else if (h.xCache && h.xCache.toLowerCase().includes('hit')) {
    fromCache = true;
  } else if (h.cfCacheStatus && ['HIT', 'REVALIDATED'].includes(h.cfCacheStatus.toUpperCase())) {
    fromCache = true;
  }

  // Analyze cache-control directives
  if (h.cacheControl) {
    const directives = h.cacheControl.toLowerCase();
    if (directives.includes('no-store')) {
      issues.push({ severity: 'warning', message: 'no-store: Response will never be cached' });
    }
    if (directives.includes('no-cache') && !h.etag && !h.lastModified) {
      issues.push({ severity: 'warning', message: 'no-cache without validators (ETag/Last-Modified): Always fetches from server' });
    }
    if (directives.includes('must-revalidate') && !h.etag && !h.lastModified) {
      issues.push({ severity: 'warning', message: 'must-revalidate without validators: Cannot revalidate efficiently' });
    }
    const maxAgeMatch = directives.match(/max-age=(\d+)/);
    if (maxAgeMatch) {
      const maxAge = parseInt(maxAgeMatch[1]);
      if (maxAge === 0) {
        issues.push({ severity: 'info', message: 'max-age=0: Content always revalidated' });
      } else if (maxAge < 60) {
        issues.push({ severity: 'info', message: `max-age=${maxAge}s: Very short cache TTL` });
      }
    }
    if (!directives.includes('max-age') && !directives.includes('s-maxage') && !h.expires) {
      issues.push({ severity: 'info', message: 'No explicit expiration set' });
    }
  } else {
    if (!h.expires) {
      issues.push({ severity: 'warning', message: 'No Cache-Control or Expires header: Browser uses heuristic caching' });
    }
  }

  // Check for expired content being served
  if (h.expires) {
    const expiresDate = new Date(h.expires);
    if (expiresDate < new Date()) {
      issues.push({ severity: 'warning', message: 'Expires header is in the past' });
    }
  }

  return { fromCache, issues };
}

chrome.webRequest.onCompleted.addListener(
  (details) => {
    if (!isRecording) return;
    if (details.type === 'main_frame' || details.tabId === -1) {
      // still log main_frame but skip internal requests
      if (details.tabId === -1) return;
    }

    const cacheHeaders = parseCacheHeaders(details.responseHeaders || []);
    const entry = {
      id: Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      url: details.url,
      method: details.method,
      type: details.type,
      statusCode: details.statusCode,
      fromCache: details.fromCache || false,
      tabId: details.tabId,
      timestamp: Date.now(),
      cacheHeaders,
      responseHeaders: details.responseHeaders || [],
    };

    const analysis = analyzeCacheStatus(entry);
    entry.analysis = analysis;

    // Update stats
    stats.total++;
    if (analysis.fromCache) {
      stats.cached++;
    } else {
      stats.network++;
    }

    requestLog.unshift(entry);
    if (requestLog.length > MAX_REQUESTS) {
      requestLog = requestLog.slice(0, MAX_REQUESTS);
    }

    // Notify popup/devtools
    chrome.runtime.sendMessage({
      type: 'NEW_REQUEST',
      data: entry,
      stats,
    }).catch(() => {});
  },
  { urls: ['<all_urls>'] },
  ['responseHeaders']
);

chrome.webRequest.onErrorOccurred.addListener(
  (details) => {
    if (!isRecording || details.tabId === -1) return;
    stats.total++;
    stats.errors++;

    const entry = {
      id: Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      url: details.url,
      method: details.method,
      type: details.type,
      statusCode: 0,
      error: details.error,
      fromCache: false,
      tabId: details.tabId,
      timestamp: Date.now(),
      cacheHeaders: {},
      analysis: { fromCache: false, issues: [{ severity: 'error', message: `Network error: ${details.error}` }] },
    };

    requestLog.unshift(entry);
    if (requestLog.length > MAX_REQUESTS) {
      requestLog = requestLog.slice(0, MAX_REQUESTS);
    }

    chrome.runtime.sendMessage({
      type: 'NEW_REQUEST',
      data: entry,
      stats,
    }).catch(() => {});
  },
  { urls: ['<all_urls>'] }
);

// Message handler
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'GET_REQUESTS':
      const tabFilter = message.tabId;
      const filtered = tabFilter
        ? requestLog.filter(r => r.tabId === tabFilter)
        : requestLog;
      sendResponse({ requests: filtered, stats });
      break;

    case 'GET_STATS':
      sendResponse({ stats });
      break;

    case 'CLEAR_LOG':
      requestLog = [];
      stats = { total: 0, cached: 0, network: 0, errors: 0 };
      sendResponse({ success: true });
      break;

    case 'TOGGLE_RECORDING':
      isRecording = message.value !== undefined ? message.value : !isRecording;
      sendResponse({ isRecording });
      break;

    case 'GET_RECORDING_STATE':
      sendResponse({ isRecording });
      break;

    case 'CLEAR_BROWSER_CACHE':
      chrome.browsingData.removeCache({ since: 0 }, () => {
        sendResponse({ success: true });
      });
      return true; // async

    case 'EXPORT_DATA':
      const exportData = {
        exportedAt: new Date().toISOString(),
        stats,
        requests: tabFilter
          ? requestLog.filter(r => r.tabId === message.tabId)
          : requestLog,
      };
      sendResponse({ data: exportData });
      break;

    default:
      sendResponse({ error: 'Unknown message type' });
  }
  return false;
});
