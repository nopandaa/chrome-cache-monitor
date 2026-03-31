const EN = {
  // Header
  appTitle: 'Cache Monitor',

  // Tabs
  tabOverview: 'Overview',
  tabRequests: 'Requests',
  tabStorage: 'Storage',
  tabTools: 'Tools',
  tabGuide: 'Guide',

  // Stats
  statTotal: 'Total',
  statCached: 'Cached',
  statNetwork: 'Network',
  statErrors: 'Errors',

  // Tooltips
  tooltipTotal: 'Total number of HTTP requests recorded from this tab.',
  tooltipCached: 'Requests served from browser/CDN cache without hitting the origin server. Higher = better performance.',
  tooltipNetwork: 'Requests that had to fetch data directly from the server. Too many can slow down the website.',
  tooltipErrors: 'Failed requests (5xx status or network errors). Could indicate server downtime or connectivity issues.',
  tooltipRatio: 'Percentage of requests served from cache. Ideally > 60% for static assets. If low, check Cache-Control header configuration on the server.',
  tooltipIssues: 'Automatically detected caching issues. Yellow = warning (needs attention), red = error (serious problem), blue = info (optimization suggestion).',
  tooltipUncached: 'Resources most frequently requested but never cached. These are the top candidates for caching optimization.',
  tooltipStorageUsage: 'Total storage used by the website in your browser, including localStorage, sessionStorage, IndexedDB, and Cache API.',
  tooltipCacheEntries: 'List of caches created by Service Workers. Each entry is a cache "bucket" storing responses from certain URLs. Too many entries can slow down the browser.',

  // Overview
  cacheHitRatio: 'Cache Hit Ratio',
  issuesFound: 'Issues Found',
  noIssues: 'No issues detected yet',
  topUncached: 'Top Uncached Resources',
  noData: 'No data yet',

  // Requests
  filterUrl: 'Filter by URL...',
  allTypes: 'All Types',
  all: 'All',
  cached: 'Cached',
  network: 'Network',
  noRequests: 'No requests captured yet',
  noMatch: 'No requests match filters',

  // Request Detail
  requestDetails: 'Request Details',
  general: 'General',
  url: 'URL',
  method: 'Method',
  status: 'Status',
  type: 'Type',
  fromCache: 'From Cache',
  time: 'Time',
  yes: 'Yes',
  no: 'No',
  error: 'Error',
  notSet: 'Not set',
  cacheHeaders: 'Cache Headers',
  issues: 'Issues',
  allResponseHeaders: 'All Response Headers',

  // Storage
  storageUsage: 'Storage Usage',
  storageLoading: 'Loading...',
  storageError: 'Cannot access storage for this page',
  totalStorage: 'Total Storage',
  cacheStorageEntries: 'Cache Storage Entries',
  noCacheEntries: 'No Cache Storage entries found',
  entries: 'entries',

  // Tools
  cacheManagement: 'Cache Management',
  diagnostics: 'Diagnostics',
  clearBrowserCache: 'Clear Browser Cache',
  clearBrowserCacheDesc: 'Delete entire browser HTTP cache. All websites will reload resources from server.',
  clearSiteData: 'Clear Site Data (Current Tab)',
  clearSiteDataDesc: 'Delete localStorage, sessionStorage, and Cache API only for the website in the active tab.',
  unregisterSW: 'Unregister Service Workers',
  unregisterSWDesc: 'Stop all Service Workers. Useful if SW is serving stale/broken content from cache.',
  checkSW: 'Check Service Workers',
  checkSWDesc: 'View registered Service Worker status: scope, state, and script URL.',
  hardReload: 'Hard Reload (Bypass Cache)',
  hardReloadDesc: 'Reload page without using cache. Equivalent to Ctrl+Shift+R.',
  confirmClearCache: 'Clear the entire browser cache?',
  cacheClearedSuccess: 'Browser cache cleared successfully.',
  siteDataCleared: 'Site data cleared (localStorage, sessionStorage, Cache API).',
  unregisteredSW: 'Unregistered {count} service worker(s).',
  noSWRegistered: 'No service workers registered.',
  hardReloadTriggered: 'Hard reload triggered.',

  // Guide
  guideHowToUseTitle: 'How to Use This Extension',
  guideHowToUse: `
    <p><strong>1. Open the website</strong> you want to monitor in the browser.</p>
    <p><strong>2. Click the extension icon</strong> in the Chrome toolbar to open the popup.</p>
    <p><strong>3. Navigate the following tabs:</strong></p>
    <ul>
      <li><strong>Overview</strong> - Summary of cache statistics and issues found.</li>
      <li><strong>Requests</strong> - Complete list of all HTTP requests, filterable and clickable for details.</li>
      <li><strong>Storage</strong> - See how much storage the website is using.</li>
      <li><strong>Tools</strong> - Buttons to clear cache and diagnose issues.</li>
      <li><strong>Guide</strong> - This page, the complete guide.</li>
    </ul>
    <p><strong>4. DevTools Panel</strong> - Press F12, then open the "Cache Monitor" tab to see requests in real-time in a more detailed table format.</p>
    <p class="guide-tip">Tip: The extension automatically records requests. Click the red dot button in the header to pause/resume recording.</p>
  `,

  guideReadingOverviewTitle: 'How to Read the Overview Tab',
  guideReadingOverview: `
    <h4>Statistics Cards</h4>
    <div class="guide-card-explain">
      <div class="guide-badge total">Total</div>
      <span>Total number of HTTP requests recorded.</span>
    </div>
    <div class="guide-card-explain">
      <div class="guide-badge cached">Cached</div>
      <span>Requests served from cache (browser/CDN). <strong>More = better.</strong></span>
    </div>
    <div class="guide-card-explain">
      <div class="guide-badge network">Network</div>
      <span>Requests that had to go to the server directly. If high, the website wastes bandwidth and is slow.</span>
    </div>
    <div class="guide-card-explain">
      <div class="guide-badge errors">Errors</div>
      <span>Failed requests (5xx / network error). <strong>If high, the server has problems.</strong></span>
    </div>

    <h4>Cache Hit Ratio</h4>
    <p>Percentage of requests served from cache.</p>
    <table class="guide-table">
      <tr><td class="good-cell">&gt; 70%</td><td>Excellent - most resources are cached.</td></tr>
      <tr><td class="ok-cell">40% - 70%</td><td>Fair - there is still room for optimization.</td></tr>
      <tr><td class="bad-cell">&lt; 40%</td><td>Poor - many resources are not cached, website is heavy.</td></tr>
    </table>

    <h4>Issues Found</h4>
    <p>Automatically detected caching issues:</p>
    <ul>
      <li><span class="guide-severity warn-text">Warning (yellow)</span> - Cache configuration has problems, needs fixing.</li>
      <li><span class="guide-severity error-text">Error (red)</span> - Serious issues causing failures.</li>
      <li><span class="guide-severity info-text">Info (blue)</span> - Optimization suggestions, not critical.</li>
    </ul>
    <p>The number on the left shows how many times the issue occurred.</p>

    <h4>Top Uncached Resources</h4>
    <p>URLs most frequently requested but <strong>never cached</strong>. These are the top candidates for optimization. The "Nx" number shows how many times the resource was re-fetched from the server.</p>
  `,

  guideReadingRequestsTitle: 'How to Read the Requests Tab',
  guideReadingRequests: `
    <h4>Left Border Color</h4>
    <ul>
      <li><span style="color:#27ae60">&#9632; Green</span> - Request served from cache (good!).</li>
      <li><span style="color:#3498db">&#9632; Blue</span> - Request from network/server.</li>
      <li><span style="color:#e07c24">&#9632; Yellow</span> - There are warnings/issues with caching.</li>
      <li><span style="color:#e94560">&#9632; Red</span> - Error / failed request.</li>
    </ul>

    <h4>Data Columns</h4>
    <ul>
      <li><strong>Status Code</strong> - 200=OK, 301/302=redirect, 304=not modified (from cache), 404=not found, 500=server error.</li>
      <li><strong>Type</strong> - XHR/Fetch=API call, JS=JavaScript, CSS=stylesheet, IMG=image, Doc=HTML page, Font=font file.</li>
      <li><strong>URL</strong> - Path of the requested resource.</li>
      <li><strong>Badge CACHE/NET</strong> - Whether the resource came from cache or network.</li>
    </ul>

    <h4>Filters</h4>
    <ul>
      <li><strong>Filter URL</strong> - Type part of a URL to search, e.g. "api" to see all API calls.</li>
      <li><strong>Type</strong> - Select a specific resource type.</li>
      <li><strong>Cache</strong> - Filter only cached or network requests.</li>
    </ul>

    <p class="guide-tip">Tip: Click a request to see full details including all response headers.</p>
  `,

  guideCacheHeadersTitle: 'Understanding Cache Headers',
  guideCacheHeaders: `
    <p>Cache headers are instructions from the server telling the browser how to store and use cache. Here is an explanation of each header:</p>

    <div class="header-explain">
      <h4>Cache-Control</h4>
      <p>The most important header for caching. Contains directives:</p>
      <table class="guide-table">
        <tr><td><code>max-age=3600</code></td><td>Cache valid for 3600 seconds (1 hour). Browser doesn't need to contact the server until time expires.</td></tr>
        <tr><td><code>no-cache</code></td><td>Browser must validate with the server before using cache (does NOT mean "don't cache").</td></tr>
        <tr><td><code>no-store</code></td><td>Don't store at all. Every request must go to the server. Typically for sensitive data.</td></tr>
        <tr><td><code>public</code></td><td>Can be cached by anyone (browser, CDN, proxy).</td></tr>
        <tr><td><code>private</code></td><td>Only browser can cache, CDN/proxy cannot. Typically for user-specific data.</td></tr>
        <tr><td><code>must-revalidate</code></td><td>After cache expires, must validate with server. Cannot use stale cache.</td></tr>
        <tr><td><code>s-maxage=3600</code></td><td>Like max-age but specifically for shared caches (CDN/proxy).</td></tr>
      </table>
    </div>

    <div class="header-explain">
      <h4>ETag</h4>
      <p>A unique "fingerprint" for each version of a resource. Example: <code>"abc123"</code></p>
      <p>When the browser wants to validate cache, it sends <code>If-None-Match: "abc123"</code> to the server. If the resource hasn't changed, the server replies <strong>304 Not Modified</strong> (saves bandwidth).</p>
    </div>

    <div class="header-explain">
      <h4>Last-Modified</h4>
      <p>Date when the resource was last modified. Example: <code>Tue, 15 Mar 2026 10:00:00 GMT</code></p>
      <p>Browser sends <code>If-Modified-Since</code> to validate. If unchanged, server replies 304.</p>
    </div>

    <div class="header-explain">
      <h4>Expires</h4>
      <p>Absolute date when cache expires. Legacy header, use <code>Cache-Control: max-age</code> instead. If both exist, <code>max-age</code> takes priority.</p>
    </div>

    <div class="header-explain">
      <h4>Age</h4>
      <p>How many seconds the resource has been in a CDN/proxy cache. Example: <code>Age: 300</code> means 5 minutes in CDN.</p>
    </div>

    <div class="header-explain">
      <h4>Vary</h4>
      <p>Tells the cache that the response may differ based on certain headers. Example: <code>Vary: Accept-Encoding</code> = response differs for gzip vs non-gzip.</p>
      <p class="guide-tip">Warning: <code>Vary: *</code> means it cannot be cached at all!</p>
    </div>

    <div class="header-explain">
      <h4>X-Cache / CF-Cache-Status</h4>
      <p>Headers from CDNs (CloudFront, Cloudflare, etc.) showing cache status on the CDN side:</p>
      <table class="guide-table">
        <tr><td><code>HIT</code></td><td>Served from CDN cache (fast, great!).</td></tr>
        <tr><td><code>MISS</code></td><td>Not in CDN cache, fetched from origin server.</td></tr>
        <tr><td><code>EXPIRED</code></td><td>CDN cache expired, re-fetching.</td></tr>
        <tr><td><code>DYNAMIC</code></td><td>Resource considered dynamic, not cached by CDN.</td></tr>
        <tr><td><code>BYPASS</code></td><td>CDN intentionally bypassed cache (usually due to certain cookies/headers).</td></tr>
      </table>
    </div>
  `,

  guideWhatIsCacheTitle: 'What Is Cache & Why Does It Matter?',
  guideWhatIsCache: `
    <h4>What Is Cache?</h4>
    <p>Cache is temporary storage that saves copies of data so subsequent requests can be served faster without fetching from the original source (server).</p>

    <h4>Types of Web Cache</h4>
    <div class="cache-type-diagram">
      <div class="cache-type-item">
        <div class="cache-type-name">Browser Cache</div>
        <div class="cache-type-desc">Stored on the user's computer. Downloaded JS, CSS, and image files are saved here. Fastest because it's local.</div>
      </div>
      <div class="cache-type-arrow">&#8595;</div>
      <div class="cache-type-item">
        <div class="cache-type-name">Service Worker Cache</div>
        <div class="cache-type-desc">Cache managed programmatically by JavaScript. Can work offline. More flexible but more complex.</div>
      </div>
      <div class="cache-type-arrow">&#8595;</div>
      <div class="cache-type-item">
        <div class="cache-type-name">CDN Cache</div>
        <div class="cache-type-desc">Edge servers spread across the world (Cloudflare, AWS CloudFront, etc.). Serves content from the location nearest to the user.</div>
      </div>
      <div class="cache-type-arrow">&#8595;</div>
      <div class="cache-type-item">
        <div class="cache-type-name">Server/Application Cache</div>
        <div class="cache-type-desc">Server-side cache (Redis, Memcached). Speeds up responses without querying the database repeatedly.</div>
      </div>
    </div>

    <h4>Why Is Cache Important?</h4>
    <ul>
      <li><strong>Speed</strong> - Resources from local cache load in milliseconds, from server can take hundreds of milliseconds.</li>
      <li><strong>Bandwidth</strong> - Reduces data transfer, saves hosting costs and mobile user data.</li>
      <li><strong>Server Load</strong> - Cache reduces the number of requests to the server, preventing overload and downtime.</li>
      <li><strong>User Experience</strong> - Fast website = happy users, better SEO, higher conversion rate.</li>
    </ul>

    <h4>When Does Cache Become a Problem?</h4>
    <ul>
      <li><strong>Stale Content</strong> - Users see old content because cache hasn't expired.</li>
      <li><strong>Cache Bloat</strong> - Too many cache entries make the browser slow.</li>
      <li><strong>Inconsistent State</strong> - Some resources are new, some are old = broken page.</li>
      <li><strong>Service Worker Stuck</strong> - SW serves old version even though there's a new update.</li>
    </ul>
  `,

  guideTroubleshootingTitle: 'Troubleshooting: Website Frequently Down',
  guideTroubleshooting: `
    <p>If your website is frequently down and you suspect caching issues, follow these steps:</p>

    <h4>1. Check Cache Hit Ratio</h4>
    <p>Open the Overview tab. If cache hit ratio is low (&lt;40%), many requests go directly to the server which can cause overload.</p>
    <p><strong>Solution:</strong> Add appropriate <code>Cache-Control</code> headers on the server for static assets.</p>

    <h4>2. Check Issues Found</h4>
    <p>Look at frequently occurring issues:</p>
    <table class="guide-table">
      <tr><td><code>no-store</code></td><td>If on static assets (JS/CSS/IMG), this is misconfigured. They should be cached.</td></tr>
      <tr><td>No Cache-Control header</td><td>Server doesn't provide caching instructions. Browser uses suboptimal heuristics.</td></tr>
      <tr><td>max-age=0</td><td>Cache always expired. Every visit = new request to server.</td></tr>
    </table>

    <h4>3. Check Top Uncached Resources</h4>
    <p>See which resources are most frequently not cached. If the same API calls are made repeatedly, consider:</p>
    <ul>
      <li>Add <code>Cache-Control: max-age=60</code> for data that rarely changes.</li>
      <li>Use <code>ETag</code> or <code>Last-Modified</code> for efficient validation.</li>
      <li>Implement client-side caching (state management).</li>
    </ul>

    <h4>4. Check Service Workers</h4>
    <p>Go to Tools tab > "Check Service Workers". If there's an active SW:</p>
    <ul>
      <li>Make sure SW has the correct cache strategy (Cache First vs Network First).</li>
      <li>Make sure SW updates cache when a new version is available.</li>
      <li>If unsure, try "Unregister Service Workers" then hard reload.</li>
    </ul>

    <h4>5. Check 5xx Status in Requests</h4>
    <p>Filter requests in the Requests tab. Look for status 500, 502, 503:</p>
    <ul>
      <li><strong>500</strong> - Internal Server Error. Problem in backend code.</li>
      <li><strong>502</strong> - Bad Gateway. Backend server not responding to reverse proxy/CDN.</li>
      <li><strong>503</strong> - Service Unavailable. Server overloaded or under maintenance.</li>
    </ul>
    <p>If you see many 502/503, this is not a caching issue but server capacity. Good caching can actually <strong>prevent</strong> this problem.</p>

    <h4>6. Emergency Steps</h4>
    <ol>
      <li>Go to Tools tab > "Clear Site Data" to clean corrupted cache.</li>
      <li>Click "Hard Reload" to reload without cache.</li>
      <li>If still problematic, "Unregister Service Workers".</li>
      <li>Export the report and share with the backend team for further analysis.</li>
    </ol>
  `,

  guideGlossaryTitle: 'Cache Terminology Glossary',
  guideGlossary: `
    <table class="guide-table glossary-table">
      <tr><td><strong>Cache Hit</strong></td><td>A request successfully served from cache without contacting the server.</td></tr>
      <tr><td><strong>Cache Miss</strong></td><td>A request not found in cache, must go to the server.</td></tr>
      <tr><td><strong>Stale</strong></td><td>Cache that has passed its max-age time, considered "expired".</td></tr>
      <tr><td><strong>Revalidation</strong></td><td>Process of checking with the server whether cache is still valid (via ETag/Last-Modified).</td></tr>
      <tr><td><strong>304 Not Modified</strong></td><td>Server response meaning "your cache is still valid, use that".</td></tr>
      <tr><td><strong>TTL (Time To Live)</strong></td><td>Duration for how long cache is considered fresh/valid.</td></tr>
      <tr><td><strong>Origin Server</strong></td><td>The main server where the original resource resides.</td></tr>
      <tr><td><strong>CDN (Content Delivery Network)</strong></td><td>Network of edge servers distributing content to locations near users.</td></tr>
      <tr><td><strong>Service Worker</strong></td><td>JavaScript script running in browser background, can intercept requests and manage cache.</td></tr>
      <tr><td><strong>Cache Busting</strong></td><td>Technique to force browser to download new file version by changing the URL (e.g.: style.css?v=2).</td></tr>
      <tr><td><strong>Heuristic Caching</strong></td><td>When server doesn't provide caching instructions, browser guesses how long to cache (usually 10% of resource age).</td></tr>
      <tr><td><strong>Proxy Cache</strong></td><td>Cache on intermediary servers (reverse proxy like Nginx, Varnish) between client and origin.</td></tr>
    </table>
  `,

  // DevTools Help
  devtoolsHelpTitle: 'Cache Monitor - Guide',
  helpReadingTable: 'How to Read the Table',
  helpStatusDesc: 'HTTP status code. <span class="status-2xx">2xx</span>=OK, <span class="status-3xx">3xx</span>=redirect, <span class="status-4xx">4xx</span>=client error, <span class="status-5xx">5xx</span>=server error.',
  helpTypeDesc: 'Resource type: XHR/Fetch=API call, JS=JavaScript, CSS=stylesheet, IMG=image, Doc=HTML, Font=font.',
  helpUrlDesc: 'Resource path. Click a row for full details.',
  helpCacheDesc: '<span class="badge badge-cached">CACHE</span> = from cache (good), <span class="badge badge-network">NET</span> = from server.',
  helpCCDesc: 'Cache instruction header from the server. See explanation below.',
  helpIssuesDesc: 'Number of caching issues detected. Click for details.',
  helpLeftBorder: 'Left Border Color',
  helpGreen: 'Request served from cache.',
  helpBlue: 'Request from network/server.',
  helpYellow: 'There are warnings on caching configuration.',
  helpCCDirectives: 'Cache-Control Directives',
  helpMaxAge: 'Cache valid for N seconds.',
  helpNoCache: 'Must validate with server before using cache.',
  helpNoStore: 'Don\'t store cache at all.',
  helpPublic: 'Can be cached by browser & CDN.',
  helpPrivate: 'Only browser can cache.',
  helpMustRevalidate: 'Must validate after expired.',
  helpDetailPanel: 'Detail Panel (right)',
  helpDetailPanelDesc: 'Click a request row to open the detail panel showing:',
  helpDetailGeneral: 'Basic request info (URL, method, status, from cache or not).',
  helpDetailCache: 'All cache-related headers. Yellow color = not set (potential issue).',
  helpDetailIssues: 'Specific issues detected on this request.',
  helpDetailHeaders: 'All response headers from the server.',
  helpCDNStatus: 'CDN Status (X-Cache / CF-Cache-Status)',
  helpHit: 'Served from CDN cache (fast!).',
  helpMiss: 'Not in CDN, fetched from origin server.',
  helpDynamic: 'Considered dynamic, not cached by CDN.',
  helpBypass: 'CDN bypassed cache (due to certain cookies/headers).',
  helpDebuggingTips: 'Debugging Tips',
  helpTip1: 'Filter URL with "api" to see all API calls.',
  helpTip2: 'Check whether static assets (JS/CSS/IMG) have proper <code>Cache-Control</code>.',
  helpTip3: 'If many 304 statuses, revalidation works but could be optimized with longer <code>max-age</code>.',
  helpTip4: 'Export report for further analysis or share with the team.',
};
