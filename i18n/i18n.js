// i18n manager - loads translations and applies them to the DOM
const I18n = {
  _lang: 'en',
  _strings: {},

  async init() {
    const stored = await new Promise(resolve => {
      chrome.storage.local.get('cacheMonitorLang', (result) => {
        resolve(result.cacheMonitorLang || null);
      });
    });
    this._lang = stored || (navigator.language.startsWith('id') ? 'id' : 'en');
    this._strings = this._lang === 'id' ? ID : EN;
  },

  get lang() {
    return this._lang;
  },

  async setLang(lang) {
    this._lang = lang;
    this._strings = lang === 'id' ? ID : EN;
    await new Promise(resolve => {
      chrome.storage.local.set({ cacheMonitorLang: lang }, resolve);
    });
    // Broadcast to other views (popup <-> devtools)
    chrome.runtime.sendMessage({ type: 'LANG_CHANGED', lang }).catch(() => {});
  },

  t(key) {
    return this._strings[key] || key;
  },

  // Apply translations to all elements with data-i18n attribute
  applyToDOM() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = this.t(key);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = this.t(key);
      if (val) el.placeholder = val;
    });

    document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
      const key = el.getAttribute('data-i18n-tooltip');
      const val = this.t(key);
      if (val) el.setAttribute('data-tooltip', val);
    });

    // Update language switcher active state
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this._lang);
    });
  },
};
