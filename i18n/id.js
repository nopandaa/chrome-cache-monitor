const ID = {
  // Header
  appTitle: 'Cache Monitor',

  // Tabs
  tabOverview: 'Ringkasan',
  tabRequests: 'Request',
  tabStorage: 'Penyimpanan',
  tabTools: 'Alat',
  tabGuide: 'Panduan',

  // Stats
  statTotal: 'Total',
  statCached: 'Ter-cache',
  statNetwork: 'Jaringan',
  statErrors: 'Error',

  // Tooltips
  tooltipTotal: 'Jumlah total semua HTTP request yang tercatat dari tab ini.',
  tooltipCached: 'Request yang dilayani dari cache browser/CDN tanpa ke server origin. Semakin tinggi = semakin baik performa.',
  tooltipNetwork: 'Request yang harus mengambil data langsung dari server. Terlalu banyak bisa memperlambat website.',
  tooltipErrors: 'Request yang gagal (status 5xx atau network error). Bisa jadi indikasi server down atau masalah koneksi.',
  tooltipRatio: 'Persentase request yang dilayani dari cache. Idealnya > 60% untuk static assets. Jika rendah, cek konfigurasi Cache-Control header di server.',
  tooltipIssues: 'Masalah caching yang terdeteksi otomatis. Warna kuning = warning (perlu perhatian), merah = error (masalah serius), biru = info (saran optimasi).',
  tooltipUncached: 'Resource yang paling sering di-request tapi tidak di-cache. Ini adalah kandidat utama untuk optimasi caching.',
  tooltipStorageUsage: 'Total penyimpanan yang digunakan website di browser kamu, termasuk localStorage, sessionStorage, IndexedDB, dan Cache API.',
  tooltipCacheEntries: 'Daftar cache yang dibuat oleh Service Worker. Setiap entry adalah "bucket" cache yang menyimpan response dari URL tertentu. Jika terlalu banyak entry bisa memperlambat browser.',

  // Overview
  cacheHitRatio: 'Rasio Cache Hit',
  issuesFound: 'Masalah Ditemukan',
  noIssues: 'Belum ada masalah terdeteksi',
  topUncached: 'Resource Paling Sering Tidak Ter-cache',
  noData: 'Belum ada data',

  // Requests
  filterUrl: 'Filter berdasarkan URL...',
  allTypes: 'Semua Tipe',
  all: 'Semua',
  cached: 'Ter-cache',
  network: 'Jaringan',
  noRequests: 'Belum ada request terekam',
  noMatch: 'Tidak ada request sesuai filter',

  // Request Detail
  requestDetails: 'Detail Request',
  general: 'Umum',
  url: 'URL',
  method: 'Method',
  status: 'Status',
  type: 'Tipe',
  fromCache: 'Dari Cache',
  time: 'Waktu',
  yes: 'Ya',
  no: 'Tidak',
  error: 'Error',
  notSet: 'Tidak diset',
  cacheHeaders: 'Header Cache',
  issues: 'Masalah',
  allResponseHeaders: 'Semua Header Response',

  // Storage
  storageUsage: 'Penggunaan Penyimpanan',
  storageLoading: 'Memuat...',
  storageError: 'Tidak dapat mengakses penyimpanan untuk halaman ini',
  totalStorage: 'Total Penyimpanan',
  cacheStorageEntries: 'Entri Cache Storage',
  noCacheEntries: 'Tidak ada entri Cache Storage ditemukan',
  entries: 'entri',

  // Tools
  cacheManagement: 'Manajemen Cache',
  diagnostics: 'Diagnostik',
  clearBrowserCache: 'Hapus Cache Browser',
  clearBrowserCacheDesc: 'Hapus seluruh HTTP cache browser. Semua website akan memuat ulang resource dari server.',
  clearSiteData: 'Hapus Data Situs (Tab Aktif)',
  clearSiteDataDesc: 'Hapus localStorage, sessionStorage, dan Cache API hanya untuk website di tab aktif.',
  unregisterSW: 'Hapus Service Worker',
  unregisterSWDesc: 'Hentikan semua Service Worker. Berguna jika SW menyajikan konten lama/rusak dari cache.',
  checkSW: 'Cek Service Worker',
  checkSWDesc: 'Lihat status Service Worker yang terdaftar: scope, state, dan script URL.',
  hardReload: 'Hard Reload (Lewati Cache)',
  hardReloadDesc: 'Muat ulang halaman tanpa menggunakan cache. Setara Ctrl+Shift+R.',
  confirmClearCache: 'Hapus seluruh cache browser?',
  cacheClearedSuccess: 'Cache browser berhasil dihapus.',
  siteDataCleared: 'Data situs dihapus (localStorage, sessionStorage, Cache API).',
  unregisteredSW: '{count} service worker berhasil dihapus.',
  noSWRegistered: 'Tidak ada service worker terdaftar.',
  hardReloadTriggered: 'Hard reload dijalankan.',

  // Guide
  guideHowToUseTitle: 'Cara Menggunakan Extension Ini',
  guideHowToUse: `
    <p><strong>1. Buka website</strong> yang ingin dimonitor di browser.</p>
    <p><strong>2. Klik icon extension</strong> di toolbar Chrome untuk membuka popup.</p>
    <p><strong>3. Navigasi tab-tab berikut:</strong></p>
    <ul>
      <li><strong>Ringkasan</strong> - Ringkasan statistik cache dan masalah yang ditemukan.</li>
      <li><strong>Request</strong> - Daftar lengkap semua HTTP request, bisa difilter dan diklik untuk detail.</li>
      <li><strong>Penyimpanan</strong> - Lihat berapa banyak penyimpanan yang digunakan website.</li>
      <li><strong>Alat</strong> - Tombol-tombol untuk membersihkan cache dan diagnosa masalah.</li>
      <li><strong>Panduan</strong> - Halaman ini, panduan lengkap.</li>
    </ul>
    <p><strong>4. DevTools Panel</strong> - Tekan F12, lalu buka tab "Cache Monitor" untuk melihat request secara real-time dalam format tabel yang lebih detail.</p>
    <p class="guide-tip">Tip: Extension otomatis merekam request. Klik tombol titik merah di header untuk pause/resume recording.</p>
  `,

  guideReadingOverviewTitle: 'Cara Membaca Tab Ringkasan',
  guideReadingOverview: `
    <h4>Kartu Statistik</h4>
    <div class="guide-card-explain">
      <div class="guide-badge total">Total</div>
      <span>Jumlah semua HTTP request yang tercatat.</span>
    </div>
    <div class="guide-card-explain">
      <div class="guide-badge cached">Ter-cache</div>
      <span>Request yang dilayani dari cache (browser/CDN). <strong>Lebih banyak = lebih baik.</strong></span>
    </div>
    <div class="guide-card-explain">
      <div class="guide-badge network">Jaringan</div>
      <span>Request yang harus ke server langsung. Jika tinggi, website boros bandwidth dan lambat.</span>
    </div>
    <div class="guide-card-explain">
      <div class="guide-badge errors">Error</div>
      <span>Request gagal (5xx / network error). <strong>Jika tinggi, server bermasalah.</strong></span>
    </div>

    <h4>Rasio Cache Hit</h4>
    <p>Persentase request yang terlayani dari cache.</p>
    <table class="guide-table">
      <tr><td class="good-cell">&gt; 70%</td><td>Sangat baik - sebagian besar resource di-cache.</td></tr>
      <tr><td class="ok-cell">40% - 70%</td><td>Cukup - masih ada ruang untuk optimasi.</td></tr>
      <tr><td class="bad-cell">&lt; 40%</td><td>Buruk - banyak resource tidak di-cache, website berat.</td></tr>
    </table>

    <h4>Masalah Ditemukan</h4>
    <p>Masalah caching yang terdeteksi otomatis:</p>
    <ul>
      <li><span class="guide-severity warn-text">Warning (kuning)</span> - Konfigurasi cache bermasalah, perlu perbaikan.</li>
      <li><span class="guide-severity error-text">Error (merah)</span> - Masalah serius yang menyebabkan kegagalan.</li>
      <li><span class="guide-severity info-text">Info (biru)</span> - Saran optimasi, bukan masalah kritis.</li>
    </ul>
    <p>Angka di sebelah kiri menunjukkan berapa kali issue tersebut terjadi.</p>

    <h4>Resource Paling Sering Tidak Ter-cache</h4>
    <p>URL yang paling sering di-request tapi <strong>tidak pernah di-cache</strong>. Ini adalah kandidat utama untuk optimasi. Angka "Nx" menunjukkan berapa kali resource tersebut diminta ulang dari server.</p>
  `,

  guideReadingRequestsTitle: 'Cara Membaca Tab Request',
  guideReadingRequests: `
    <h4>Warna Garis Kiri</h4>
    <ul>
      <li><span style="color:#27ae60">&#9632; Hijau</span> - Request dilayani dari cache (bagus!).</li>
      <li><span style="color:#3498db">&#9632; Biru</span> - Request dari network/server.</li>
      <li><span style="color:#e07c24">&#9632; Kuning</span> - Ada warning/issue pada caching.</li>
      <li><span style="color:#e94560">&#9632; Merah</span> - Error / request gagal.</li>
    </ul>

    <h4>Kolom Data</h4>
    <ul>
      <li><strong>Status Code</strong> - 200=OK, 301/302=redirect, 304=not modified (dari cache), 404=not found, 500=server error.</li>
      <li><strong>Type</strong> - XHR/Fetch=API call, JS=JavaScript, CSS=stylesheet, IMG=gambar, Doc=halaman HTML, Font=font file.</li>
      <li><strong>URL</strong> - Path resource yang diminta.</li>
      <li><strong>Badge CACHE/NET</strong> - Apakah resource dari cache atau network.</li>
    </ul>

    <h4>Filter</h4>
    <ul>
      <li><strong>Filter URL</strong> - Ketik sebagian URL untuk mencari, misal "api" untuk melihat semua API call.</li>
      <li><strong>Type</strong> - Pilih tipe resource tertentu.</li>
      <li><strong>Cache</strong> - Filter hanya yang cached atau yang network.</li>
    </ul>

    <p class="guide-tip">Tip: Klik request untuk melihat detail lengkap termasuk semua response headers.</p>
  `,

  guideCacheHeadersTitle: 'Memahami Cache Headers',
  guideCacheHeaders: `
    <p>Cache headers adalah instruksi dari server yang memberi tahu browser bagaimana menyimpan dan menggunakan cache. Berikut penjelasan tiap header:</p>

    <div class="header-explain">
      <h4>Cache-Control</h4>
      <p>Header paling penting untuk caching. Berisi perintah (directive):</p>
      <table class="guide-table">
        <tr><td><code>max-age=3600</code></td><td>Cache valid selama 3600 detik (1 jam). Browser tidak perlu ke server sampai waktu habis.</td></tr>
        <tr><td><code>no-cache</code></td><td>Browser harus validasi ke server sebelum menggunakan cache (bukan berarti "jangan cache").</td></tr>
        <tr><td><code>no-store</code></td><td>Jangan simpan sama sekali. Setiap request harus ke server. Biasa untuk data sensitif.</td></tr>
        <tr><td><code>public</code></td><td>Boleh di-cache oleh siapapun (browser, CDN, proxy).</td></tr>
        <tr><td><code>private</code></td><td>Hanya browser yang boleh cache, CDN/proxy tidak boleh. Biasa untuk data user-specific.</td></tr>
        <tr><td><code>must-revalidate</code></td><td>Setelah cache expired, wajib validasi ke server. Tidak boleh pakai cache basi.</td></tr>
        <tr><td><code>s-maxage=3600</code></td><td>Seperti max-age tapi khusus untuk shared cache (CDN/proxy).</td></tr>
      </table>
    </div>

    <div class="header-explain">
      <h4>ETag</h4>
      <p>Semacam "sidik jari" unik untuk setiap versi resource. Contoh: <code>"abc123"</code></p>
      <p>Ketika browser ingin validasi cache, ia kirim <code>If-None-Match: "abc123"</code> ke server. Jika resource belum berubah, server balas <strong>304 Not Modified</strong> (hemat bandwidth).</p>
    </div>

    <div class="header-explain">
      <h4>Last-Modified</h4>
      <p>Tanggal terakhir resource diubah. Contoh: <code>Tue, 15 Mar 2026 10:00:00 GMT</code></p>
      <p>Browser kirim <code>If-Modified-Since</code> untuk validasi. Jika belum berubah, server balas 304.</p>
    </div>

    <div class="header-explain">
      <h4>Expires</h4>
      <p>Tanggal absolut kapan cache expired. Header lama, sebaiknya pakai <code>Cache-Control: max-age</code> sebagai gantinya. Jika keduanya ada, <code>max-age</code> yang diutamakan.</p>
    </div>

    <div class="header-explain">
      <h4>Age</h4>
      <p>Berapa detik resource sudah ada di cache CDN/proxy. Contoh: <code>Age: 300</code> berarti sudah 5 menit di CDN.</p>
    </div>

    <div class="header-explain">
      <h4>Vary</h4>
      <p>Memberi tahu cache bahwa response bisa berbeda berdasarkan header tertentu. Contoh: <code>Vary: Accept-Encoding</code> = response beda untuk gzip vs non-gzip.</p>
      <p class="guide-tip">Perhatian: <code>Vary: *</code> berarti tidak bisa di-cache sama sekali!</p>
    </div>

    <div class="header-explain">
      <h4>X-Cache / CF-Cache-Status</h4>
      <p>Header dari CDN (CloudFront, Cloudflare, dll) yang menunjukkan status cache di sisi CDN:</p>
      <table class="guide-table">
        <tr><td><code>HIT</code></td><td>Dilayani dari cache CDN (cepat, bagus!).</td></tr>
        <tr><td><code>MISS</code></td><td>Tidak ada di cache CDN, diambil dari server origin.</td></tr>
        <tr><td><code>EXPIRED</code></td><td>Cache CDN sudah expired, mengambil ulang.</td></tr>
        <tr><td><code>DYNAMIC</code></td><td>Resource dianggap dinamis, tidak di-cache CDN.</td></tr>
        <tr><td><code>BYPASS</code></td><td>CDN sengaja melewati cache (biasanya karena ada cookie/header tertentu).</td></tr>
      </table>
    </div>
  `,

  guideWhatIsCacheTitle: 'Apa Itu Cache & Mengapa Penting?',
  guideWhatIsCache: `
    <h4>Apa Itu Cache?</h4>
    <p>Cache adalah penyimpanan sementara yang menyimpan salinan data agar request berikutnya bisa dilayani lebih cepat tanpa harus mengambil ulang dari sumber asli (server).</p>

    <h4>Jenis-Jenis Cache di Web</h4>
    <div class="cache-type-diagram">
      <div class="cache-type-item">
        <div class="cache-type-name">Browser Cache</div>
        <div class="cache-type-desc">Disimpan di komputer user. File JS, CSS, gambar yang sudah diunduh disimpan di sini. Tercepat karena lokal.</div>
      </div>
      <div class="cache-type-arrow">&#8595;</div>
      <div class="cache-type-item">
        <div class="cache-type-name">Service Worker Cache</div>
        <div class="cache-type-desc">Cache yang dikelola programatically oleh JavaScript. Bisa bekerja offline. Lebih fleksibel tapi lebih kompleks.</div>
      </div>
      <div class="cache-type-arrow">&#8595;</div>
      <div class="cache-type-item">
        <div class="cache-type-name">CDN Cache</div>
        <div class="cache-type-desc">Server edge yang tersebar di seluruh dunia (Cloudflare, AWS CloudFront, dll). Menyajikan konten dari lokasi terdekat user.</div>
      </div>
      <div class="cache-type-arrow">&#8595;</div>
      <div class="cache-type-item">
        <div class="cache-type-name">Server/Application Cache</div>
        <div class="cache-type-desc">Cache di sisi server (Redis, Memcached). Mempercepat response tanpa query database berulang-ulang.</div>
      </div>
    </div>

    <h4>Mengapa Cache Penting?</h4>
    <ul>
      <li><strong>Kecepatan</strong> - Resource dari cache lokal dimuat dalam milidetik, dari server bisa ratusan milidetik.</li>
      <li><strong>Bandwidth</strong> - Mengurangi transfer data, hemat biaya hosting dan data mobile user.</li>
      <li><strong>Beban Server</strong> - Cache mengurangi jumlah request ke server, mencegah overload dan downtime.</li>
      <li><strong>Pengalaman User</strong> - Website cepat = user happy, SEO lebih baik, conversion rate naik.</li>
    </ul>

    <h4>Kapan Cache Jadi Masalah?</h4>
    <ul>
      <li><strong>Stale Content</strong> - User melihat konten lama karena cache belum expired.</li>
      <li><strong>Cache Bloat</strong> - Terlalu banyak entry cache membuat browser lambat.</li>
      <li><strong>Inconsistent State</strong> - Sebagian resource baru, sebagian lama = halaman rusak.</li>
      <li><strong>Service Worker Stuck</strong> - SW menyajikan versi lama meskipun ada update baru.</li>
    </ul>
  `,

  guideTroubleshootingTitle: 'Troubleshooting: Website Sering Down',
  guideTroubleshooting: `
    <p>Jika website sering down dan kamu menduga masalah caching, ikuti langkah berikut:</p>

    <h4>1. Cek Rasio Cache Hit</h4>
    <p>Buka tab Ringkasan. Jika rasio cache hit rendah (&lt;40%), banyak request langsung ke server yang bisa menyebabkan overload.</p>
    <p><strong>Solusi:</strong> Tambahkan <code>Cache-Control</code> header yang sesuai di server untuk static assets.</p>

    <h4>2. Cek Masalah Ditemukan</h4>
    <p>Perhatikan issue yang sering muncul:</p>
    <table class="guide-table">
      <tr><td><code>no-store</code></td><td>Jika pada static assets (JS/CSS/IMG), ini salah konfigurasi. Seharusnya di-cache.</td></tr>
      <tr><td>No Cache-Control header</td><td>Server tidak memberi instruksi caching. Browser pakai heuristic yang tidak optimal.</td></tr>
      <tr><td>max-age=0</td><td>Cache selalu expired. Setiap kunjungan = request baru ke server.</td></tr>
    </table>

    <h4>3. Cek Resource Tidak Ter-cache</h4>
    <p>Lihat resource apa yang paling sering tidak di-cache. Jika ada API call yang sama dipanggil berulang-ulang, pertimbangkan:</p>
    <ul>
      <li>Tambahkan <code>Cache-Control: max-age=60</code> untuk data yang jarang berubah.</li>
      <li>Gunakan <code>ETag</code> atau <code>Last-Modified</code> untuk validasi efisien.</li>
      <li>Implementasi client-side caching (state management).</li>
    </ul>

    <h4>4. Cek Service Worker</h4>
    <p>Buka tab Alat > "Cek Service Worker". Jika ada SW yang aktif:</p>
    <ul>
      <li>Pastikan SW memiliki strategi cache yang benar (Cache First vs Network First).</li>
      <li>Pastikan SW meng-update cache saat ada versi baru.</li>
      <li>Jika ragu, coba "Hapus Service Worker" lalu hard reload.</li>
    </ul>

    <h4>5. Cek Status 5xx di Request</h4>
    <p>Filter request di tab Request. Cari status 500, 502, 503:</p>
    <ul>
      <li><strong>500</strong> - Internal Server Error. Masalah di kode backend.</li>
      <li><strong>502</strong> - Bad Gateway. Server backend tidak merespons ke reverse proxy/CDN.</li>
      <li><strong>503</strong> - Service Unavailable. Server overload atau sedang maintenance.</li>
    </ul>
    <p>Jika banyak 502/503, ini bukan masalah caching tapi server capacity. Caching yang baik justru bisa <strong>mencegah</strong> masalah ini.</p>

    <h4>6. Langkah Darurat</h4>
    <ol>
      <li>Buka tab Alat > "Hapus Data Situs" untuk membersihkan cache yang rusak.</li>
      <li>Klik "Hard Reload" untuk memuat ulang tanpa cache.</li>
      <li>Jika masih bermasalah, "Hapus Service Worker".</li>
      <li>Export report lalu share ke tim backend untuk analisis lebih lanjut.</li>
    </ol>
  `,

  guideGlossaryTitle: 'Glosarium Istilah Cache',
  guideGlossary: `
    <table class="guide-table glossary-table">
      <tr><td><strong>Cache Hit</strong></td><td>Request yang berhasil dilayani dari cache tanpa ke server.</td></tr>
      <tr><td><strong>Cache Miss</strong></td><td>Request yang tidak ditemukan di cache, harus ke server.</td></tr>
      <tr><td><strong>Stale</strong></td><td>Cache yang sudah melewati waktu max-age, dianggap "basi".</td></tr>
      <tr><td><strong>Revalidation</strong></td><td>Proses mengecek ke server apakah cache masih valid (via ETag/Last-Modified).</td></tr>
      <tr><td><strong>304 Not Modified</strong></td><td>Response server yang berarti "cache kamu masih valid, pakai itu saja".</td></tr>
      <tr><td><strong>TTL (Time To Live)</strong></td><td>Durasi berapa lama cache dianggap segar/valid.</td></tr>
      <tr><td><strong>Origin Server</strong></td><td>Server utama tempat resource asli berada.</td></tr>
      <tr><td><strong>CDN (Content Delivery Network)</strong></td><td>Jaringan server edge yang mendistribusikan konten ke lokasi dekat user.</td></tr>
      <tr><td><strong>Service Worker</strong></td><td>Script JavaScript yang berjalan di background browser, bisa intercept request dan mengelola cache.</td></tr>
      <tr><td><strong>Cache Busting</strong></td><td>Teknik memaksa browser mengunduh versi baru file dengan mengubah URL (misal: style.css?v=2).</td></tr>
      <tr><td><strong>Heuristic Caching</strong></td><td>Ketika server tidak memberi instruksi caching, browser menebak sendiri berapa lama men-cache (biasanya 10% dari umur resource).</td></tr>
      <tr><td><strong>Proxy Cache</strong></td><td>Cache di server perantara (reverse proxy seperti Nginx, Varnish) antara client dan origin.</td></tr>
    </table>
  `,

  // DevTools Help
  devtoolsHelpTitle: 'Cache Monitor - Panduan',
  helpReadingTable: 'Cara Membaca Tabel',
  helpStatusDesc: 'HTTP status code. <span class="status-2xx">2xx</span>=OK, <span class="status-3xx">3xx</span>=redirect, <span class="status-4xx">4xx</span>=client error, <span class="status-5xx">5xx</span>=server error.',
  helpTypeDesc: 'Jenis resource: XHR/Fetch=API call, JS=JavaScript, CSS=stylesheet, IMG=gambar, Doc=HTML, Font=font.',
  helpUrlDesc: 'Path resource. Klik baris untuk detail lengkap.',
  helpCacheDesc: '<span class="badge badge-cached">CACHE</span> = dari cache (bagus), <span class="badge badge-network">NET</span> = dari server.',
  helpCCDesc: 'Header instruksi caching dari server. Lihat penjelasan di bawah.',
  helpIssuesDesc: 'Jumlah masalah caching yang terdeteksi. Klik untuk detail.',
  helpLeftBorder: 'Warna Garis Kiri',
  helpGreen: 'Request dilayani dari cache.',
  helpBlue: 'Request dari network/server.',
  helpYellow: 'Ada warning pada konfigurasi caching.',
  helpCCDirectives: 'Cache-Control Directives',
  helpMaxAge: 'Cache valid selama N detik.',
  helpNoCache: 'Harus validasi ke server sebelum pakai cache.',
  helpNoStore: 'Jangan simpan cache sama sekali.',
  helpPublic: 'Boleh di-cache oleh browser & CDN.',
  helpPrivate: 'Hanya browser yang boleh cache.',
  helpMustRevalidate: 'Wajib validasi setelah expired.',
  helpDetailPanel: 'Panel Detail (kanan)',
  helpDetailPanelDesc: 'Klik baris request untuk membuka panel detail yang menampilkan:',
  helpDetailGeneral: 'Info dasar request (URL, method, status, dari cache atau tidak).',
  helpDetailCache: 'Semua header terkait caching. Warna kuning = not set (potensi masalah).',
  helpDetailIssues: 'Masalah spesifik yang terdeteksi pada request ini.',
  helpDetailHeaders: 'Semua header response dari server.',
  helpCDNStatus: 'Status CDN (X-Cache / CF-Cache-Status)',
  helpHit: 'Dilayani dari cache CDN (cepat!).',
  helpMiss: 'Tidak ada di CDN, diambil dari server origin.',
  helpDynamic: 'Dianggap dinamis, tidak di-cache CDN.',
  helpBypass: 'CDN melewati cache (karena cookie/header tertentu).',
  helpDebuggingTips: 'Tips Debugging',
  helpTip1: 'Filter URL dengan kata "api" untuk melihat semua API call.',
  helpTip2: 'Cek apakah static assets (JS/CSS/IMG) memiliki <code>Cache-Control</code> yang tepat.',
  helpTip3: 'Jika banyak status 304, berarti revalidation berjalan tapi bisa dioptimasi dengan <code>max-age</code> lebih panjang.',
  helpTip4: 'Export report untuk analisis lebih lanjut atau share ke tim.',
};
