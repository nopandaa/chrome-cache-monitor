# Cache Monitor - Chrome Extension

Chrome extension untuk monitoring dan analisis cache browser, HTTP cache headers, dan storage usage.

## Instalasi

1. Buka Chrome, navigasi ke `chrome://extensions/`
2. Aktifkan **Developer mode** (toggle di kanan atas)
3. Klik **Load unpacked**
4. Pilih folder `chrome-cache-monitor`

## Fitur

### Popup Dashboard
- **Overview**: Statistik cache hit/miss ratio, daftar issues, dan top uncached resources
- **Requests**: Log semua network request dengan filter by URL, type, dan cache status
- **Storage**: Lihat penggunaan localStorage, sessionStorage, dan Cache API
- **Tools**: Clear cache, unregister service workers, hard reload

### DevTools Panel
- Buka DevTools (F12) > Tab "Cache Monitor"
- Tabel request real-time dengan detail cache headers
- Detail pane untuk inspeksi per-request

### Cache Analysis
Extension menganalisis setiap response untuk:
- Missing `Cache-Control` headers
- `no-store` / `no-cache` tanpa validators (ETag/Last-Modified)
- `max-age=0` atau TTL sangat pendek
- Expired content
- CDN cache status (X-Cache, CF-Cache-Status)

### Export
Export laporan JSON lengkap untuk analisis lebih lanjut.
