// ==UserScript==
// @name         Velvet After Hours — GGAI Red-Light & Romance Theme
// @namespace    https://github.com/thuytrangvuong0806-dev/velvet-ggai
// @version      1.0.0
// @description  Theme Phố Đèn Đỏ · Nightlife · Club · Romance kèm trình phát nhạc SoundCloud/Spotify/Playlist cho Google AI Studio.
// @author       thuytrangvuong0806-dev
// @match        https://aistudio.google.com/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM.getValue
// @grant        GM.setValue
// @connect      api.github.com
// @connect      raw.githubusercontent.com
// @connect      on.soundcloud.com
// @connect      soundcloud.com
// @connect      w.soundcloud.com
// @connect      open.spotify.com
// @connect      *
// @updateURL    https://raw.githubusercontent.com/thuytrangvuong0806-dev/velvet-ggai/main/velvet-after-hours.user.js
// @downloadURL  https://raw.githubusercontent.com/thuytrangvuong0806-dev/velvet-ggai/main/velvet-after-hours.user.js
// ==/UserScript==

(() => {
  'use strict';
  if (window.top !== window.self) return;
  if (window.__vrVelvetLoaded) return;
  window.__vrVelvetLoaded = true;

  /* =========================================================================
   * 1. 9 BẢNG MÀU KHỚP 9 ẢNH REPO background-romance (8 DARK + 1 LIGHT CHỮ ĐEN)
   * ========================================================================= */
  const LIGHT_THEME_ID = 'rose-penthouse';
  const THEME_ORDER = [
    'red-light-district',
    'velvet-cabaret',
    'midnight-club',
    'neon-kabukicho',
    'rouge-boudoir',
    'champagne-vip',
    'cherry-martini',
    'whiskey-satin',
    'rose-penthouse'
  ];

  const THEMES = {
    'red-light-district': {
      num: '01', name: 'Red Light District', sub: 'Neon Crimson & Wet Asphalt', mode: 'dark',
      baseColor: '#120509', baseGrad: 'linear-gradient(160deg, #270914 0%, #0b0306 100%)', tintRgb: '18, 5, 10',
      cardRgb: '22, 8, 13', cardUserRgb: '38, 12, 22',
      topGrad: 'linear-gradient(180deg, rgba(18,5,10,0.74) 0%, rgba(18,5,10,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(18,5,10,0.04) 0%, rgba(18,5,10,0.82) 100%)',
      sidebarBg: 'rgba(19, 6, 11, 0.98)', menuBg: 'rgba(21, 7, 13, 0.96)', ribbonBg: 'rgba(36, 11, 20, 0.98)',
      text: '#FCEEF2', textMuted: '#CFA4B3', accent: '#FF5E8A', accentSoft: 'rgba(255, 94, 138, 0.16)',
      glow: 'rgba(255, 58, 116, 0.44)',
      border: 'rgba(255, 98, 142, 0.40)', borderSoft: 'rgba(255, 98, 142, 0.20)',
      btnBg: 'rgba(66, 18, 34, 0.84)', btnHover: '#FF5E8A', btnHoverText: '#19050B',
      warnBg: 'rgba(220, 72, 92, 0.30)', warnBorder: '#FF7086', warnText: '#FFD6DC',
      coverText: '#FFF3F6', coverScrim: 'linear-gradient(180deg, rgba(20,5,10,0.10) 0%, rgba(20,5,10,0.78) 100%)'
    },
    'velvet-cabaret': {
      num: '02', name: 'Velvet Cabaret', sub: 'Burgundy Curtains & Rose Gold', mode: 'dark',
      baseColor: '#16070B', baseGrad: 'linear-gradient(160deg, #2d0d17 0%, #0d0407 100%)', tintRgb: '22, 7, 12',
      cardRgb: '27, 10, 16', cardUserRgb: '44, 16, 24',
      topGrad: 'linear-gradient(180deg, rgba(22,7,12,0.74) 0%, rgba(22,7,12,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(22,7,12,0.04) 0%, rgba(22,7,12,0.82) 100%)',
      sidebarBg: 'rgba(24, 8, 14, 0.98)', menuBg: 'rgba(26, 9, 15, 0.96)', ribbonBg: 'rgba(42, 15, 23, 0.98)',
      text: '#F9ECEA', textMuted: '#CCA8AA', accent: '#F0B5A8', accentSoft: 'rgba(240, 181, 168, 0.16)',
      glow: 'rgba(240, 150, 140, 0.38)',
      border: 'rgba(232, 160, 152, 0.38)', borderSoft: 'rgba(232, 160, 152, 0.19)',
      btnBg: 'rgba(68, 24, 34, 0.84)', btnHover: '#E69F92', btnHoverText: '#1A070C',
      warnBg: 'rgba(210, 88, 76, 0.30)', warnBorder: '#EB887A', warnText: '#FFDAD4',
      coverText: '#FFF4F2', coverScrim: 'linear-gradient(180deg, rgba(22,7,12,0.12) 0%, rgba(22,7,12,0.78) 100%)'
    },
    'midnight-club': {
      num: '03', name: 'Midnight Club', sub: 'Ultraviolet Bass & Magenta', mode: 'dark',
      baseColor: '#0E0716', baseGrad: 'linear-gradient(160deg, #1f0d33 0%, #090410 100%)', tintRgb: '15, 7, 24',
      cardRgb: '19, 10, 29', cardUserRgb: '32, 16, 48',
      topGrad: 'linear-gradient(180deg, rgba(15,7,24,0.74) 0%, rgba(15,7,24,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(15,7,24,0.04) 0%, rgba(15,7,24,0.82) 100%)',
      sidebarBg: 'rgba(17, 9, 26, 0.98)', menuBg: 'rgba(18, 10, 28, 0.96)', ribbonBg: 'rgba(32, 16, 48, 0.98)',
      text: '#F5ECFF', textMuted: '#BEA6D8', accent: '#E37BFF', accentSoft: 'rgba(227, 123, 255, 0.16)',
      glow: 'rgba(214, 92, 255, 0.44)',
      border: 'rgba(218, 126, 255, 0.40)', borderSoft: 'rgba(218, 126, 255, 0.20)',
      btnBg: 'rgba(54, 24, 78, 0.84)', btnHover: '#DC72FA', btnHoverText: '#12061D',
      warnBg: 'rgba(212, 74, 124, 0.30)', warnBorder: '#F27EA8', warnText: '#FFD6E6',
      coverText: '#FAF3FF', coverScrim: 'linear-gradient(180deg, rgba(14,6,22,0.12) 0%, rgba(14,6,22,0.78) 100%)'
    },
    'neon-kabukicho': {
      num: '04', name: 'Neon Kabukicho', sub: 'Rainy Alley, Scarlet & Glow', mode: 'dark',
      baseColor: '#0A0B14', baseGrad: 'linear-gradient(160deg, #1a1126 0%, #07080f 100%)', tintRgb: '11, 11, 20',
      cardRgb: '15, 15, 25', cardUserRgb: '26, 19, 36',
      topGrad: 'linear-gradient(180deg, rgba(11,11,20,0.74) 0%, rgba(11,11,20,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(11,11,20,0.04) 0%, rgba(11,11,20,0.82) 100%)',
      sidebarBg: 'rgba(13, 13, 22, 0.98)', menuBg: 'rgba(15, 14, 24, 0.96)', ribbonBg: 'rgba(27, 21, 39, 0.98)',
      text: '#F2EFFA', textMuted: '#B2ACC8', accent: '#FF6B9D', accentSoft: 'rgba(255, 107, 157, 0.16)',
      glow: 'rgba(255, 78, 145, 0.42)',
      border: 'rgba(255, 112, 162, 0.38)', borderSoft: 'rgba(128, 198, 255, 0.22)',
      btnBg: 'rgba(42, 26, 56, 0.84)', btnHover: '#FF6B9D', btnHoverText: '#110916',
      warnBg: 'rgba(218, 78, 102, 0.30)', warnBorder: '#FF7C94', warnText: '#FFD9E0',
      coverText: '#FAF7FF', coverScrim: 'linear-gradient(180deg, rgba(10,10,18,0.12) 0%, rgba(10,10,18,0.78) 100%)'
    },
    'rouge-boudoir': {
      num: '05', name: 'Rouge Boudoir', sub: 'Silk Sheets & Dim Candlelight', mode: 'dark',
      baseColor: '#190A0D', baseGrad: 'linear-gradient(160deg, #2f1219 0%, #100608 100%)', tintRgb: '24, 10, 13',
      cardRgb: '29, 13, 17', cardUserRgb: '46, 20, 26',
      topGrad: 'linear-gradient(180deg, rgba(24,10,13,0.74) 0%, rgba(24,10,13,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(24,10,13,0.04) 0%, rgba(24,10,13,0.82) 100%)',
      sidebarBg: 'rgba(27, 11, 15, 0.98)', menuBg: 'rgba(28, 12, 16, 0.96)', ribbonBg: 'rgba(45, 19, 25, 0.98)',
      text: '#FBECEB', textMuted: '#D2AAB0', accent: '#F49FB0', accentSoft: 'rgba(244, 159, 176, 0.16)',
      glow: 'rgba(244, 128, 152, 0.38)',
      border: 'rgba(240, 154, 170, 0.38)', borderSoft: 'rgba(240, 154, 170, 0.19)',
      btnBg: 'rgba(68, 28, 38, 0.84)', btnHover: '#EB8DA0', btnHoverText: '#1C090D',
      warnBg: 'rgba(214, 86, 86, 0.30)', warnBorder: '#F08080', warnText: '#FFD8D8',
      coverText: '#FFF3F4', coverScrim: 'linear-gradient(180deg, rgba(24,10,13,0.12) 0%, rgba(24,10,13,0.78) 100%)'
    },
    'champagne-vip': {
      num: '06', name: 'Champagne VIP', sub: 'Gold Lounge & Black Velvet', mode: 'dark',
      baseColor: '#130F09', baseGrad: 'linear-gradient(160deg, #261d11 0%, #0b0805 100%)', tintRgb: '19, 14, 8',
      cardRgb: '24, 19, 12', cardUserRgb: '38, 30, 18',
      topGrad: 'linear-gradient(180deg, rgba(19,14,8,0.74) 0%, rgba(19,14,8,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(19,14,8,0.04) 0%, rgba(19,14,8,0.82) 100%)',
      sidebarBg: 'rgba(22, 17, 10, 0.98)', menuBg: 'rgba(24, 18, 11, 0.96)', ribbonBg: 'rgba(40, 31, 19, 0.98)',
      text: '#FAF1DE', textMuted: '#CBB896', accent: '#E8C988', accentSoft: 'rgba(232, 201, 136, 0.16)',
      glow: 'rgba(232, 194, 114, 0.38)',
      border: 'rgba(228, 194, 130, 0.38)', borderSoft: 'rgba(228, 194, 130, 0.19)',
      btnBg: 'rgba(60, 46, 26, 0.84)', btnHover: '#DDBB72', btnHoverText: '#161108',
      warnBg: 'rgba(206, 104, 68, 0.30)', warnBorder: '#E88A66', warnText: '#FFE0D0',
      coverText: '#FFF8EA', coverScrim: 'linear-gradient(180deg, rgba(18,13,7,0.12) 0%, rgba(18,13,7,0.78) 100%)'
    },
    'cherry-martini': {
      num: '07', name: 'Cherry Martini', sub: 'Maraschino Glow & Smoked Glass', mode: 'dark',
      baseColor: '#17080F', baseGrad: 'linear-gradient(160deg, #2e0d1e 0%, #0e0409 100%)', tintRgb: '23, 8, 15',
      cardRgb: '28, 11, 19', cardUserRgb: '45, 17, 30',
      topGrad: 'linear-gradient(180deg, rgba(23,8,15,0.74) 0%, rgba(23,8,15,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(23,8,15,0.04) 0%, rgba(23,8,15,0.82) 100%)',
      sidebarBg: 'rgba(25, 9, 17, 0.98)', menuBg: 'rgba(27, 10, 18, 0.96)', ribbonBg: 'rgba(44, 16, 29, 0.98)',
      text: '#FDEEF4', textMuted: '#D4A5B8', accent: '#FF7AA8', accentSoft: 'rgba(255, 122, 168, 0.16)',
      glow: 'rgba(255, 96, 154, 0.42)',
      border: 'rgba(255, 124, 172, 0.40)', borderSoft: 'rgba(255, 124, 172, 0.20)',
      btnBg: 'rgba(72, 22, 44, 0.84)', btnHover: '#FF7AA8', btnHoverText: '#1A0710',
      warnBg: 'rgba(220, 74, 98, 0.30)', warnBorder: '#FF7890', warnText: '#FFD6DF',
      coverText: '#FFF3F8', coverScrim: 'linear-gradient(180deg, rgba(22,7,14,0.12) 0%, rgba(22,7,14,0.78) 100%)'
    },
    'whiskey-satin': {
      num: '08', name: 'Whiskey & Satin', sub: 'Amber Bar, Jazz & Warm Skin', mode: 'dark',
      baseColor: '#160E0A', baseGrad: 'linear-gradient(160deg, #2a1912 0%, #0d0806 100%)', tintRgb: '22, 14, 10',
      cardRgb: '27, 18, 14', cardUserRgb: '42, 28, 21',
      topGrad: 'linear-gradient(180deg, rgba(22,14,10,0.74) 0%, rgba(22,14,10,0.10) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(22,14,10,0.04) 0%, rgba(22,14,10,0.82) 100%)',
      sidebarBg: 'rgba(25, 16, 12, 0.98)', menuBg: 'rgba(26, 17, 13, 0.96)', ribbonBg: 'rgba(42, 28, 21, 0.98)',
      text: '#F7EAE2', textMuted: '#C9B0A2', accent: '#E5A87E', accentSoft: 'rgba(229, 168, 126, 0.16)',
      glow: 'rgba(229, 152, 102, 0.36)',
      border: 'rgba(224, 162, 122, 0.38)', borderSoft: 'rgba(224, 162, 122, 0.19)',
      btnBg: 'rgba(62, 40, 29, 0.84)', btnHover: '#D8976C', btnHoverText: '#190F0A',
      warnBg: 'rgba(208, 92, 68, 0.30)', warnBorder: '#EB826B', warnText: '#FFDAD0',
      coverText: '#FFF4ED', coverScrim: 'linear-gradient(180deg, rgba(20,12,8,0.12) 0%, rgba(20,12,8,0.78) 100%)'
    },
    'rose-penthouse': {
      num: '09', name: 'Rose Penthouse', sub: 'Light · Tự ghép ảnh sáng nhất · Chữ đen sắc nét', mode: 'light',
      baseColor: '#F6ECEF', baseGrad: 'linear-gradient(160deg, #fcf5f7 0%, #ead8de 100%)', tintRgb: '252, 245, 247',
      cardRgb: '255, 251, 252', cardUserRgb: '248, 238, 242',
      topGrad: 'linear-gradient(180deg, rgba(255,251,252,0.90) 0%, rgba(255,251,252,0.24) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(255,251,252,0.08) 0%, rgba(255,251,252,0.92) 100%)',
      sidebarBg: 'rgba(254, 249, 251, 0.98)', menuBg: 'rgba(255, 251, 252, 0.98)', ribbonBg: 'rgba(244, 232, 237, 0.98)',
      text: '#111111', textMuted: '#3E3539', accent: '#9E1B46', accentSoft: 'rgba(158, 27, 70, 0.12)',
      glow: 'rgba(158, 27, 70, 0.24)',
      border: 'rgba(158, 27, 70, 0.36)', borderSoft: 'rgba(158, 27, 70, 0.20)',
      btnBg: 'rgba(245, 232, 237, 0.95)', btnHover: '#9E1B46', btnHoverText: '#FFFFFF',
      warnBg: 'rgba(186, 46, 62, 0.14)', warnBorder: '#A82638', warnText: '#7A1120',
      coverText: '#FFF8FA', coverScrim: 'linear-gradient(180deg, rgba(35,10,20,0.14) 0%, rgba(35,10,20,0.74) 100%)'
    }
  };

  const CHAT_FONTS = [
    { id: 'Lora', label: 'Lora — Lãng mạn cổ điển' },
    { id: 'Cormorant Garamond', label: 'Cormorant Garamond — Thanh mảnh quyến rũ' },
    { id: 'Playfair Display', label: 'Playfair Display — Sang trọng quý phái' },
    { id: 'Crimson Pro', label: 'Crimson Pro — Tiểu thuyết đêm muộn' },
    { id: 'Spectral', label: 'Spectral — Mê hoặc bay bổng' },
    { id: 'EB Garamond', label: 'EB Garamond — Cổ điển tinh tế' },
    { id: 'Newsreader', label: 'Newsreader — Êm mắt hiện đại' },
    { id: 'Philosopher', label: 'Philosopher — Mộng mơ' },
    { id: 'Nunito', label: 'Nunito — Tròn dịu hiện đại' },
    { id: 'Be Vietnam Pro', label: 'Be Vietnam Pro — Gọn sắc nét' }
  ];

  const PLACEHOLDER_PRESETS = [
    'Whisper your midnight desire…',
    'Meet me under the neon lights…',
    'Tonight belongs to us…',
    'Pour another glass & tell me more…',
    'What happens after midnight…'
  ];

  const DEFAULT_TRACK = {
    id: 'default-wyw',
    title: 'Wyw my sweetie #JerseyClub (Slowed)',
    url: 'https://on.soundcloud.com/j7s2MbXMZU5Q5aqvK1'
  };

  /* =========================================================================
   * 2. CẤU HÌNH & LƯU TRỮ
   * ========================================================================= */
  const FIXED_MENU_TITLE = 'Velvet After Hours';
  const STORAGE_KEY = 'vr_velvet_aistudio_v1';
  const GH_CACHE_KEY = 'vr_velvet_gh_cache_v2';
  const SC_CACHE_KEY = 'vr_velvet_sc_cache_v1';
  const IDB_NAME = 'vr_velvet_media_v1';

  const DEFAULT_CFG = {
    theme: 'red-light-district',
    githubRepo: 'thuytrangvuong0806-dev/background-romance',
    useCustomBg: false,
    bgUrl: '',
    bgBlur: 0,
    bgTint: 8,
    cardOpacity: 74,
    chatWidth: 860,
    chatFont: 'Lora',
    customChatFont: '',
    fontSize: 14,
    lineHeight: 1.72,
    btnIdle: 'Seduce',
    btnRunning: 'Neon lights flickering…',
    placeholder: 'Whisper your midnight desire…',
    antiMisclick: true,
    hideThinking: true,
    showTurnStats: true,
    showFloatStats: false,
    userLabel: 'LỜI THÌ THẦM',
    aiPrefix: 'Đêm',
    useCustomCover: false,
    coverUrl: '',
    orbPos: null,
    menuPos: null,
    musicEnabled: true,
    musicDockOpen: true,
    musicDockExpanded: false,
    musicCurrentUrl: DEFAULT_TRACK.url,
    musicCurrentTitle: DEFAULT_TRACK.title,
    musicVolume: 72,
    musicLoop: true,
    musicPlaylists: [DEFAULT_TRACK],
    musicOrbPos: null,
    musicDockPos: null
  };

  function normalizeCfg(rawObj) {
    const merged = { ...DEFAULT_CFG, ...(rawObj || {}) };
    if (!THEMES[merged.theme]) merged.theme = DEFAULT_CFG.theme;
    if (!Array.isArray(merged.musicPlaylists) || !merged.musicPlaylists.length) {
      merged.musicPlaylists = [{ ...DEFAULT_TRACK }];
    }
    // Tự động chuyển link mặc định cũ (Spotify) sang link SoundCloud mới
    if (/open\.spotify\.com\/track\/3YXG57Sbn1ZXKi4TWCgpJ0/i.test(merged.musicCurrentUrl || '')) {
      merged.musicCurrentUrl = DEFAULT_TRACK.url;
      merged.musicCurrentTitle = DEFAULT_TRACK.title;
    }
    merged.musicPlaylists = merged.musicPlaylists.map((it) => {
      if (it && it.id === 'default-wyw' && /open\.spotify\.com\/track\/3YXG57Sbn1ZXKi4TWCgpJ0/i.test(it.url || '')) {
        return { ...DEFAULT_TRACK };
      }
      return it;
    });
    return merged;
  }

  let cfg = (() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return normalizeCfg(s ? JSON.parse(s) : null);
    } catch {
      return normalizeCfg(null);
    }
  })();

  async function gmGet(key, fallback = '') {
    try {
      if (typeof GM !== 'undefined' && typeof GM.getValue === 'function') return await GM.getValue(key, fallback);
      if (typeof GM_getValue === 'function') return GM_getValue(key, fallback);
    } catch {}
    return fallback;
  }

  function gmSet(key, val) {
    try {
      if (typeof GM !== 'undefined' && typeof GM.setValue === 'function') { GM.setValue(key, val); return; }
      if (typeof GM_setValue === 'function') { GM_setValue(key, val); }
    } catch {}
  }

  const saveCfg = () => {
    const json = JSON.stringify(cfg);
    try { localStorage.setItem(STORAGE_KEY, json); } catch {}
    gmSet(STORAGE_KEY, json);
  };

  async function loadPersistedCfg() {
    try {
      const gmRaw = await gmGet(STORAGE_KEY, '');
      const lsRaw = localStorage.getItem(STORAGE_KEY) || '';
      const raw = gmRaw || lsRaw;
      if (raw) {
        cfg = normalizeCfg(JSON.parse(raw));
        saveCfg();
      }
    } catch {}
  }

  const themeImages = {};
  const githubThemeUrls = {};
  let githubGallery = [];
  let detectedLightIdx = -1;
  let media = { bgData: '', coverData: '', audioData: '', audioName: '' };

  function openDB() {
    return new Promise((res, rej) => {
      if (!window.indexedDB) return rej();
      const r = indexedDB.open(IDB_NAME, 1);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains('img')) r.result.createObjectStore('img');
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej();
    });
  }

  async function dbGet(k) {
    try {
      const db = await openDB();
      return await new Promise((res) => {
        const req = db.transaction('img', 'readonly').objectStore('img').get(k);
        req.onsuccess = () => res(req.result || '');
        req.onerror = () => res('');
      });
    } catch { return ''; }
  }

  async function dbSet(k, v) {
    try {
      const db = await openDB();
      return await new Promise((res) => {
        const tx = db.transaction('img', 'readwrite');
        tx.objectStore('img').put(v, k);
        tx.oncomplete = () => res(true);
        tx.onerror = () => res(false);
      });
    } catch { return false; }
  }

  async function loadAllSavedLocalMedia() {
    media.bgData = await dbGet('bgData');
    media.coverData = await dbGet('coverData');
    media.audioData = await dbGet('audioData');
    media.audioName = await dbGet('audioName');
    await Promise.all(THEME_ORDER.map(async (id) => {
      const d = await dbGet('theme_' + id);
      if (d) themeImages[id] = d;
    }));
  }

  function resizeDataUrl(dataUrl, maxW = 1440, quality = 0.88) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => {
        let w = im.width, h = im.height;
        if (w <= maxW) return resolve(dataUrl);
        h = Math.round((h * maxW) / w);
        w = maxW;
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(im, 0, 0, w, h);
        try { resolve(cv.toDataURL('image/jpeg', quality)); } catch { resolve(dataUrl); }
      };
      im.onerror = () => resolve(dataUrl);
      im.src = dataUrl;
    });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
  }

  function fileToDataUrl(file, maxW = 1440) {
    return blobToDataUrl(file).then((d) => resizeDataUrl(d, maxW, 0.88));
  }

  function gmRequest(opts) {
    return new Promise((resolve, reject) => {
      const fn = (typeof GM !== 'undefined' && typeof GM.xmlHttpRequest === 'function')
        ? GM.xmlHttpRequest
        : (typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest : null);
      if (!fn) return reject(new Error('NO_GM'));
      let done = false;
      const fin = (ok, v) => { if (!done) { done = true; ok ? resolve(v) : reject(v); } };
      try {
        const p = fn({
          timeout: 14000,
          ...opts,
          onload: (res) => fin(true, res),
          onerror: (err) => fin(false, err),
          ontimeout: () => fin(false, new Error('TIMEOUT'))
        });
        if (p && typeof p.then === 'function') p.then((res) => fin(true, res), (err) => fin(false, err));
      } catch (e) { fin(false, e); }
    });
  }

  async function fetchJsonCrossOrigin(url, headers = { Accept: 'application/vnd.github+json' }) {
    try {
      const res = await gmRequest({ method: 'GET', url, headers });
      if (res && res.status >= 200 && res.status < 300 && res.responseText) {
        return JSON.parse(res.responseText);
      }
    } catch {}
    const r = await fetch(url, { headers });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  }

  /* =========================================================================
   * 3. ĐỒNG BỘ GITHUB & TỰ ĐO ĐỘ SÁNG ĐỂ GHÉP ẢNH SÁNG NHẤT VÀO LIGHT MODE
   * ========================================================================= */
  function parseGithubSpec(raw) {
    const s = (raw || '').trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    const cleaned = s.replace(/^(?:raw\.)?github(?:usercontent)?\.com\//i, '');
    const parts = cleaned.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    const owner = parts[0];
    const repo = parts[1].replace(/\.git$/i, '');
    let rest = parts.slice(2);
    if (rest[0] === 'refs' && rest[1] === 'heads' && rest[2]) rest = rest.slice(3);
    else if ((rest[0] === 'tree' || rest[0] === 'blob') && rest[1]) rest = rest.slice(2);
    else if (rest.length >= 1 && /^(main|master)$/i.test(rest[0])) rest = rest.slice(1);
    return { owner, repo, path: rest.join('/') };
  }

  function applyGithubGallery(items, lightIdx = -1) {
    githubGallery = items || [];
    THEME_ORDER.forEach((id) => delete githubThemeUrls[id]);
    if (!githubGallery.length) return;

    const validLight = lightIdx >= 0 && lightIdx < githubGallery.length ? lightIdx : githubGallery.length - 1;
    detectedLightIdx = validLight;

    const darkThemes = THEME_ORDER.filter((id) => id !== LIGHT_THEME_ID);
    const darkItems = githubGallery.filter((_, idx) => idx !== validLight);

    githubThemeUrls[LIGHT_THEME_ID] = githubGallery[validLight].url;
    darkThemes.forEach((id, i) => {
      const item = darkItems[i] || githubGallery[i % githubGallery.length];
      if (item && item.url) githubThemeUrls[id] = item.url;
    });
  }

  function measureImageLuminance(url) {
    return new Promise((resolve) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.referrerPolicy = 'no-referrer';
      const timer = setTimeout(() => resolve(-1), 6500);
      im.onload = () => {
        clearTimeout(timer);
        try {
          const cv = document.createElement('canvas');
          cv.width = 16; cv.height = 16;
          const ctx = cv.getContext('2d');
          ctx.drawImage(im, 0, 0, 16, 16);
          const data = ctx.getImageData(0, 0, 16, 16).data;
          let sum = 0;
          for (let i = 0; i < data.length; i += 4) {
            sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          }
          resolve(sum / (data.length / 4));
        } catch {
          resolve(-1);
        }
      };
      im.onerror = () => { clearTimeout(timer); resolve(-1); };
      im.src = url;
    });
  }

  async function detectAndAssignBrightestImage(items) {
    if (!items || items.length < 2) return;
    const scores = await Promise.all(items.map((it) => measureImageLuminance(it.url)));
    let bestIdx = -1;
    let bestLum = -1;
    for (let i = 0; i < scores.length; i++) {
      if (scores[i] > bestLum) {
        bestLum = scores[i];
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      applyGithubGallery(items, bestIdx);
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({
          repo: cfg.githubRepo, items, lightIdx: bestIdx, ts: Date.now()
        }));
      } catch {}
      currentBgUrl = '';
      renderGithubBgChips();
      refreshAllThumbnails();
      applyTheme();
      const brightName = items[bestIdx].name.replace(/\.[^.]+$/, '');
      setStatus(`Đã nạp ${items.length} ảnh · ghép ảnh sáng nhất (${brightName}) vào 09 Light Mode ✓`);
    }
  }

  function loadGithubCache() {
    try {
      const raw = localStorage.getItem(GH_CACHE_KEY);
      if (!raw) return { ok: false, fresh: false, hasLight: false };
      const parsed = JSON.parse(raw);
      const specA = parseGithubSpec(parsed.repo || '');
      const specB = parseGithubSpec(cfg.githubRepo || '');
      const sameRepo = specA && specB && specA.owner === specB.owner && specA.repo === specB.repo && specA.path === specB.path;
      if (parsed && sameRepo && Array.isArray(parsed.items) && parsed.items.length > 0) {
        const hasLight = typeof parsed.lightIdx === 'number' && parsed.lightIdx >= 0;
        applyGithubGallery(parsed.items, hasLight ? parsed.lightIdx : -1);
        const fresh = typeof parsed.ts === 'number' && (Date.now() - parsed.ts < 30 * 60 * 1000);
        return { ok: true, fresh, hasLight };
      }
    } catch {}
    return { ok: false, fresh: false, hasLight: false };
  }

  async function syncGithubRepo(forceNotify = false) {
    const spec = parseGithubSpec(cfg.githubRepo);
    if (!spec) {
      if (forceNotify) toast('Link GitHub chưa đúng dạng owner/repo');
      return;
    }

    setStatus(`Đang đồng bộ ảnh từ GitHub (${spec.owner}/${spec.repo})…`);
    const isImgFile = (name) => /\.(jpe?g|png|webp|gif|avif)$/i.test(name || '');
    const collect = [];

    try {
      const baseApi = `https://api.github.com/repos/${spec.owner}/${spec.repo}/contents${spec.path ? '/' + spec.path : ''}`;
      const list = await fetchJsonCrossOrigin(baseApi);
      if (Array.isArray(list)) {
        const dirs = [];
        for (const entry of list) {
          if (entry.type === 'file' && isImgFile(entry.name) && entry.download_url) {
            collect.push({ name: entry.name, url: entry.download_url });
          } else if (entry.type === 'dir' && dirs.length < 6) {
            dirs.push(entry.url);
          }
        }
        if (collect.length < THEME_ORDER.length && dirs.length > 0) {
          for (const dUrl of dirs) {
            try {
              const sub = await fetchJsonCrossOrigin(dUrl);
              if (Array.isArray(sub)) {
                for (const entry of sub) {
                  if (entry.type === 'file' && isImgFile(entry.name) && entry.download_url) {
                    collect.push({ name: entry.name, url: entry.download_url });
                  }
                }
              }
            } catch {}
          }
        }
      }
    } catch {}

    if (collect.length === 0) {
      for (const branch of ['main', 'master']) {
        try {
          const treeApi = `https://api.github.com/repos/${spec.owner}/${spec.repo}/git/trees/${branch}?recursive=1`;
          const data = await fetchJsonCrossOrigin(treeApi);
          if (data && Array.isArray(data.tree)) {
            const prefix = spec.path ? spec.path + '/' : '';
            for (const node of data.tree) {
              if (node.type === 'blob' && isImgFile(node.path) && (!prefix || node.path.startsWith(prefix))) {
                const name = node.path.split('/').pop() || node.path;
                const url = `https://raw.githubusercontent.com/${spec.owner}/${spec.repo}/${branch}/${encodeURI(node.path)}`;
                collect.push({ name, url });
              }
            }
            if (collect.length > 0) break;
          }
        } catch {}
      }
    }

    collect.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

    if (collect.length > 0) {
      applyGithubGallery(collect, -1);
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ repo: cfg.githubRepo, items: collect, lightIdx: -1, ts: Date.now() }));
      } catch {}
      currentBgUrl = '';
      renderGithubBgChips();
      refreshAllThumbnails();
      applyTheme();
      setStatus(`Đã nạp ${collect.length} ảnh — đang tự đo độ sáng chọn ảnh cho Light Mode…`);
      if (forceNotify) toast(`Đã đồng bộ ${collect.length} ảnh từ GitHub ✓`);
      detectAndAssignBrightestImage(collect);
    } else {
      setStatus('Không đọc được ảnh từ repo GitHub (kiểm tra repo đã đặt Public & có ảnh chưa).');
      if (forceNotify) toast('Chưa lấy được ảnh từ repo GitHub — kiểm tra Public nhé');
    }
  }

  function loadIntoImg(imgEl, url, onDone) {
    if (!imgEl) return;
    if (!url) {
      imgEl.style.opacity = '0';
      imgEl.removeAttribute('src');
      if (onDone) onDone(false);
      return;
    }

    const reqId = String(Date.now() + Math.random());
    imgEl.dataset.reqId = reqId;
    imgEl.referrerPolicy = 'no-referrer';

    const finish = (ok) => {
      if (imgEl.dataset.reqId !== reqId) return;
      imgEl.style.opacity = ok ? '1' : '0';
      if (onDone) onDone(ok);
    };

    if (url.startsWith('data:') || url.startsWith('blob:')) {
      imgEl.onload = () => finish(true);
      imgEl.onerror = () => finish(false);
      imgEl.src = url;
      if (imgEl.complete && imgEl.naturalWidth > 0) finish(true);
      return;
    }

    imgEl.style.opacity = '1';
    imgEl.onload = () => finish(true);
    imgEl.onerror = async () => {
      if (imgEl.dataset.reqId !== reqId) return;
      imgEl.style.opacity = '0';
      try {
        const cached = await dbGet('cache_' + url);
        if (cached) {
          imgEl.onload = () => finish(true);
          imgEl.onerror = () => finish(false);
          imgEl.src = cached;
          return;
        }
        const res = await gmRequest({ method: 'GET', url, responseType: 'blob' });
        let dataUrl = '';
        if (res && res.status >= 200 && res.status < 400) {
          if (res.response instanceof Blob && res.response.size > 150) {
            dataUrl = await blobToDataUrl(res.response);
          } else if (res.response instanceof ArrayBuffer && res.response.byteLength > 150) {
            dataUrl = await blobToDataUrl(new Blob([res.response], { type: 'image/jpeg' }));
          }
        }
        if (dataUrl && dataUrl.startsWith('data:image/')) {
          const compact = await resizeDataUrl(dataUrl, 1360, 0.86);
          dbSet('cache_' + url, compact);
          imgEl.onload = () => finish(true);
          imgEl.onerror = () => finish(false);
          imgEl.src = compact;
          return;
        }
      } catch {}
      finish(false);
    };

    imgEl.src = url;
    if (imgEl.complete && imgEl.naturalWidth > 0) finish(true);
  }

  /* =========================================================================
   * 4. NẠP GOOGLE FONTS
   * ========================================================================= */
  const SINGLE_WEIGHT_SCRIPTS = new Set([
    'Monsieur La Doulaise', 'Great Vibes', 'Pinyon Script', 'Italianno', 'Alex Brush', 'Mrs Saint Delafield', 'Dancing Script'
  ]);
  const loadedFonts = new Set();

  function loadFont(name) {
    const clean = (name || '').trim();
    if (!clean || loadedFonts.has(clean)) return;
    loadedFonts.add(clean);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    const enc = encodeURIComponent(clean).replace(/%20/g, '+');
    link.href = SINGLE_WEIGHT_SCRIPTS.has(clean)
      ? `https://fonts.googleapis.com/css2?family=${enc}&display=swap`
      : `https://fonts.googleapis.com/css2?family=${enc}:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap`;
    document.head.appendChild(link);
  }

  /* =========================================================================
   * 5. PHÂN TÍCH & TỰ GIẢI MÃ NHẠC (ON.SOUNDCLOUD.COM, SOUNDCLOUD, SPOTIFY, YT, MP3)
   * ========================================================================= */
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const scCache = (() => {
    try { return JSON.parse(localStorage.getItem(SC_CACHE_KEY) || '{}') || {}; } catch { return {}; }
  })();
  const saveScCache = () => {
    try { localStorage.setItem(SC_CACHE_KEY, JSON.stringify(scCache)); } catch {}
  };

  function buildSoundCloudWidgetSrc(targetUrl) {
    return `https://w.soundcloud.com/player/?url=${encodeURIComponent(targetUrl)}&color=%23ff5e8a&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`;
  }

  async function resolveSoundCloud(rawUrl) {
    const url = (rawUrl || '').trim();
    if (scCache[url] && scCache[url].embedUrl) return scCache[url];

    let canonicalUrl = url.replace(/^https?:\/\/m\.soundcloud\.com\//i, 'https://soundcloud.com/');

    // Tự giải mã link rút gọn on.soundcloud.com -> link gốc soundcloud.com/...
    if (/^https?:\/\/on\.soundcloud\.com\//i.test(canonicalUrl)) {
      try {
        const res = await gmRequest({ method: 'GET', url: canonicalUrl });
        if (res && res.finalUrl && /soundcloud\.com\//i.test(res.finalUrl) && !/on\.soundcloud\.com/i.test(res.finalUrl)) {
          canonicalUrl = res.finalUrl;
        } else if (res && res.responseText) {
          const mCanon = res.responseText.match(/<link[^>]+rel=["']canonical["'][^>]+href=["'](https?:\/\/soundcloud\.com\/[^"']+)["']/i)
            || res.responseText.match(/<meta[^>]+property=["']og:url["'][^>]+content=["'](https?:\/\/soundcloud\.com\/[^"']+)["']/i)
            || res.responseText.match(/https:\/\/soundcloud\.com\/[a-zA-Z0-9_-]+\/(?:sets\/)?[a-zA-Z0-9_-]+/);
          if (mCanon) canonicalUrl = mCanon[1] || mCanon[0];
        }
        try {
          const u = new URL(canonicalUrl);
          const secret = u.searchParams.get('secret_token');
          canonicalUrl = `${u.origin}${u.pathname.replace(/\/+$/, '')}${secret ? '?secret_token=' + encodeURIComponent(secret) : ''}`;
        } catch {}
      } catch {}
    }

    let embedUrl = buildSoundCloudWidgetSrc(canonicalUrl);
    let title = '';
    let isList = /\/sets\//i.test(canonicalUrl);

    // Gọi SoundCloud oEmbed (không cần API key) để lấy URL api.soundcloud.com/tracks/... chuẩn nhất
    try {
      const oembed = await fetchJsonCrossOrigin(
        `https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(canonicalUrl)}`,
        { Accept: 'application/json' }
      );
      if (oembed) {
        if (oembed.title) title = oembed.title;
        if (oembed.html) {
          const mSrc = oembed.html.match(/src=["']([^"']+)["']/i);
          if (mSrc && mSrc[1]) {
            const rawSrc = mSrc[1].replace(/&amp;/g, '&');
            try {
              const u = new URL(rawSrc);
              const apiUrl = u.searchParams.get('url');
              if (apiUrl) {
                if (/\/(playlists|sets)\//i.test(apiUrl)) isList = true;
                embedUrl = buildSoundCloudWidgetSrc(apiUrl);
              } else {
                embedUrl = rawSrc;
              }
            } catch {
              embedUrl = rawSrc;
            }
          }
        }
      }
    } catch {}

    const result = {
      embedUrl,
      openUrl: canonicalUrl,
      title,
      isList,
      badge: isList ? 'SC Playlist' : 'SoundCloud'
    };

    if (!/on\.soundcloud\.com/i.test(canonicalUrl) || /api\.soundcloud\.com/i.test(embedUrl)) {
      scCache[url] = result;
      saveScCache();
    }
    return result;
  }

  function parseMusicSource(rawUrl) {
    const url = (rawUrl || '').trim();
    if (!url) return null;

    if (url === 'local:audio') {
      return { kind: 'audio', src: media.audioData || '', openUrl: '', isList: false, badge: 'MP3' };
    }

    const spUrl = url.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|playlist|album|artist|episode|show)\/([a-zA-Z0-9]+)/i);
    const spUri = url.match(/^spotify:(track|playlist|album|artist|episode|show):([a-zA-Z0-9]+)/i);
    const sp = spUrl || spUri;
    if (sp) {
      const mediaType = sp[1].toLowerCase();
      const id = sp[2];
      return {
        kind: 'spotify',
        mediaType,
        id,
        embedUrl: `https://open.spotify.com/embed/${mediaType}/${id}?utm_source=generator&theme=0`,
        openUrl: `https://open.spotify.com/${mediaType}/${id}`,
        isList: mediaType === 'playlist' || mediaType === 'album' || mediaType === 'artist',
        badge: mediaType === 'playlist' ? 'Spotify Playlist' : (mediaType === 'album' ? 'Spotify Album' : 'Spotify')
      };
    }

    if (/(?:youtube\.com|youtu\.be)/i.test(url)) {
      let vid = '';
      let listId = '';
      try {
        const u = new URL(url);
        listId = u.searchParams.get('list') || '';
        vid = u.searchParams.get('v') || '';
        if (!vid) {
          const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/i) || (u.hostname.includes('youtu.be') ? u.pathname.match(/^\/([^/?]+)/) : null);
          if (m) vid = m[1];
        }
      } catch {}
      if (vid) {
        const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(vid)}${listId ? `?list=${encodeURIComponent(listId)}` : ''}`;
        return { kind: 'youtube', embedUrl, openUrl: url, isList: !!listId, badge: listId ? 'YT Playlist' : 'YouTube' };
      }
      if (listId) {
        const embedUrl = `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(listId)}`;
        return { kind: 'youtube', embedUrl, openUrl: url, isList: true, badge: 'YT Playlist' };
      }
    }

    if (/soundcloud\.com\//i.test(url)) {
      const cached = scCache[url];
      if (cached && cached.embedUrl) {
        return {
          kind: 'soundcloud',
          embedUrl: cached.embedUrl,
          openUrl: cached.openUrl || url,
          isList: !!cached.isList,
          badge: cached.badge || (cached.isList ? 'SC Playlist' : 'SoundCloud'),
          needsResolve: false
        };
      }
      const isShort = /^https?:\/\/on\.soundcloud\.com\//i.test(url);
      return {
        kind: 'soundcloud',
        embedUrl: buildSoundCloudWidgetSrc(url),
        openUrl: url,
        isList: /\/sets\//i.test(url),
        badge: /\/sets\//i.test(url) ? 'SC Playlist' : 'SoundCloud',
        needsResolve: isShort || true
      };
    }

    if (/^(data:audio\/|blob:)/i.test(url) || /\.(mp3|wav|ogg|m4a|aac|flac|webm)(\?.*)?$/i.test(url)) {
      return { kind: 'audio', src: url, openUrl: url, isList: false, badge: 'Audio' };
    }

    if (/^https?:\/\//i.test(url)) {
      return { kind: 'embed', embedUrl: url, openUrl: url, isList: false, badge: 'Embed' };
    }

    return null;
  }

  async function resolveMusicTitle(url, fallback) {
    const cleanFallback = (fallback || '').trim();
    if (cleanFallback) return cleanFallback;
    const parsed = parseMusicSource(url);
    if (!parsed) return 'Midnight Track';
    if (parsed.kind === 'soundcloud') {
      const sc = await resolveSoundCloud(url);
      return sc.title || (sc.isList ? 'SoundCloud Playlist' : 'SoundCloud Track');
    }
    if (parsed.kind === 'spotify') {
      try {
        const info = await fetchJsonCrossOrigin(
          `https://open.spotify.com/oembed?url=${encodeURIComponent(parsed.openUrl)}`,
          { Accept: 'application/json' }
        );
        if (info && info.title) return info.title;
      } catch {}
      return parsed.isList ? 'Spotify Playlist' : 'Spotify Track';
    }
    if (parsed.kind === 'youtube') return parsed.isList ? 'YouTube Playlist' : 'YouTube Audio';
    if (parsed.kind === 'audio') {
      if (url === 'local:audio') return media.audioName || 'Nhạc từ máy';
      const seg = url.split('?')[0].split('/').pop() || 'Audio Track';
      return decodeURIComponent(seg).replace(/\.[^.]+$/, '');
    }
    return 'Midnight Lounge';
  }

  /* =========================================================================
   * 6. STYLESHEET — XÓA TRIỆT ĐỂ LỚP PHỦ GGAI + CHỮ ĐEN SẮC NÉT CHO LIGHT MODE
   * ========================================================================= */
  function injectStyles() {
    if (document.getElementById('vr-velvet-style')) return;
    const style = document.createElement('style');
    style.id = 'vr-velvet-style';
    style.textContent = `
      ms-frozen-lake-overlay, .ms-frozen-lake-overlay,
      .chat-scrim, .bottom-scrim, .prompt-input-scrim {
        display: none !important;
        pointer-events: none !important;
      }
      ms-chat-session::before, ms-chat-session::after,
      ms-autoscroll-container::before, ms-autoscroll-container::after,
      section.chunk-editor-main::before, section.chunk-editor-main::after,
      .chat-view-container::before, .chat-view-container::after,
      ms-prompt-input-wrapper::before {
        background: none !important;
        background-image: none !important;
      }

      body.vr-hide-thinking [data-vr-is-thought="1"],
      body.vr-hide-thinking ms-thought-chunk,
      body.vr-hide-thinking .thought-container,
      body.vr-hide-thinking .thoughts-container,
      body.vr-hide-thinking .thought-panel,
      body.vr-hide-thinking ms-chat-turn[data-vr-thought-only="1"] {
        display: none !important;
      }

      html, body, app-root, ms-app, ms-playground, ms-chunk-editor,
      section.chunk-editor, section.chunk-editor-main, ms-chat-session,
      ms-autoscroll-container, mat-sidenav-container, mat-sidenav-content,
      .mat-drawer-container, .mat-drawer-content, .chat-view-container {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }

      :root {
        --vr-base: #120509;
        --vr-base-grad: linear-gradient(160deg, #270914 0%, #0b0306 100%);
        --vr-wash: radial-gradient(ellipse at center, rgba(18,5,10,0.08) 42%, rgba(18,5,10,0.30) 100%);
        --vr-card: rgba(22, 8, 13, 0.74);
        --vr-card-user: rgba(38, 12, 22, 0.78);
        --vr-top-grad: linear-gradient(180deg, rgba(18,5,10,0.74) 0%, rgba(18,5,10,0.10) 100%);
        --vr-bot-grad: linear-gradient(180deg, rgba(18,5,10,0.04) 0%, rgba(18,5,10,0.82) 100%);
        --vr-sidebar-bg: rgba(19, 6, 11, 0.98);
        --vr-menu-bg: rgba(21, 7, 13, 0.96);
        --vr-ribbon: rgba(36, 11, 20, 0.98);
        --vr-text: #FCEEF2;
        --vr-muted: #CFA4B3;
        --vr-accent: #FF5E8A;
        --vr-accent-soft: rgba(255, 94, 138, 0.16);
        --vr-glow: rgba(255, 58, 116, 0.44);
        --vr-border: rgba(255, 98, 142, 0.40);
        --vr-border-soft: rgba(255, 98, 142, 0.20);
        --vr-btn-bg: rgba(66, 18, 34, 0.84);
        --vr-btn-hover: #FF5E8A;
        --vr-btn-hover-text: #19050B;
        --vr-warn-bg: rgba(220, 72, 92, 0.30);
        --vr-warn-border: #FF7086;
        --vr-warn-text: #FFD6DC;
        --vr-cover-text: #FFF3F6;
        --vr-cover-scrim: linear-gradient(180deg, rgba(20,5,10,0.10), rgba(20,5,10,0.78));
        --vr-chat-font: 'Lora', Georgia, serif;
        --vr-user-font: 'Nunito', sans-serif;
        --vr-chat-size: 14px;
        --vr-chat-lh: 1.72;
        --vr-chat-width: 860px;
        --vr-menu-script: 'Alex Brush', 'Great Vibes', cursive;
        --vr-menu-font: 'Cormorant Garamond', Georgia, serif;
      }

      :root, html, body, .dark-theme, .light-theme, app-root, ms-app {
        --color-surface: transparent !important;
        --color-surface-dim: transparent !important;
        --color-surface-bright: transparent !important;
        --color-surface-container-lowest: transparent !important;
        --color-surface-container-low: transparent !important;
        --color-surface-container: transparent !important;
        --color-surface-container-high: transparent !important;
        --color-surface-container-highest: transparent !important;
        --color-background: transparent !important;
        --color-v3-surface: transparent !important;
        --color-v3-background: transparent !important;
        --color-v3-surface-container: transparent !important;
        --color-v3-surface-container-low: transparent !important;
        --color-v3-surface-container-lowest: transparent !important;
        --color-v3-surface-container-high: transparent !important;
        --color-v3-surface-container-highest: transparent !important;
        --mat-app-background-color: transparent !important;
        --mat-sidenav-content-background-color: transparent !important;
        --mat-sys-background: transparent !important;
        --mat-sys-surface: transparent !important;
        --mat-sys-surface-dim: transparent !important;
        --mat-sys-surface-bright: transparent !important;
        --mat-sys-surface-container: transparent !important;
        --mat-sys-surface-container-low: transparent !important;
        --mat-sys-surface-container-lowest: transparent !important;
        --mat-sys-surface-container-high: transparent !important;
        --mat-sys-surface-container-highest: transparent !important;
        --gm3-sys-color-background: transparent !important;
        --gm3-sys-color-surface: transparent !important;
        --gm3-sys-color-surface-container: transparent !important;
        --gm3-sys-color-surface-container-lowest: transparent !important;
        --gm3-sys-color-surface-container-low: transparent !important;
        --gm3-sys-color-surface-container-high: transparent !important;
        --gm3-sys-color-surface-container-highest: transparent !important;
        --sys-surface: transparent !important;
        --sys-background: transparent !important;
        --mdc-theme-surface: transparent !important;
        --mdc-theme-background: transparent !important;
      }

      html, body {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        color: var(--vr-text) !important;
        transform: none !important;
      }

      #vr-bg-stage {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        z-index: 0 !important;
        pointer-events: none !important;
        overflow: hidden !important;
        background: var(--vr-base-grad) !important;
        transform: translateZ(0);
        will-change: transform;
        contain: strict;
      }
      #vr-bg-img {
        position: absolute !important;
        top: 0 !important;
        left: 0 !important;
        z-index: 1 !important;
        object-fit: cover !important;
        object-position: center center !important;
        display: block !important;
        opacity: 0;
        pointer-events: none !important;
        transition: opacity 0.30s ease;
      }
      #vr-bg-wash {
        position: absolute !important;
        inset: 0 !important;
        z-index: 2 !important;
        background: var(--vr-wash) !important;
        pointer-events: none !important;
      }

      body > app-root,
      ms-app, ms-console-app, ms-playground, ms-playground-page,
      mat-sidenav-container, mat-sidenav-content,
      .mat-drawer-container, .mat-drawer-content,
      .banner-and-app-container, .makersuite-layout, .overall-container,
      .layout-wrapper, .router-outlet-wrapper, .content-container,
      .page-content-wrapper, .page-container,
      ms-chunk-editor, ms-chunk-editor > section,
      section.chunk-editor, section.chunk-editor-main,
      ms-prompt-renderer, ms-prompt-switcher, ms-bidi-chat,
      ms-chat-session, ms-autoscroll-container,
      cdk-virtual-scroll-viewport, .cdk-virtual-scroll-content-wrapper,
      .multiturn-editor, .main-content, .chat-view-container,
      .chat-container, .conversation-container, .turns-container,
      .chat-session-content, .turn-wrapper,
      ms-library, ms-my-library, ms-history,
      ms-zero-state, .zero-state-container, ms-hallucinations-disclaimer,
      ms-applets-gallery, ms-applets-gallery > *, main {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      app-root { position: relative !important; z-index: 1 !important; }
      .cdk-overlay-container { z-index: 9000 !important; }

      /* Sidebar & Run Settings đặc nền dễ đọc */
      ms-navbar, ms-navbar > *, ms-sidenav, ms-nav-rail, ms-navigation,
      ms-console-sidenav, mat-sidenav, .mat-sidenav, .mat-drawer, nav {
        border: none !important;
        box-shadow: none !important;
      }
      [data-vr-sidebar="1"], .mat-drawer-opened,
      ms-navbar, ms-sidenav, ms-nav-rail, ms-navigation, ms-console-sidenav,
      mat-sidenav, .mat-sidenav, .mat-drawer, .mat-drawer-inner-container, nav,
      ms-run-settings, ms-right-side-panel {
        --color-surface: var(--vr-sidebar-bg) !important;
        --color-surface-container-lowest: var(--vr-sidebar-bg) !important;
        --color-surface-container-low: var(--vr-sidebar-bg) !important;
        --color-surface-container: var(--vr-sidebar-bg) !important;
        --color-surface-container-high: var(--vr-sidebar-bg) !important;
        --color-background: var(--vr-sidebar-bg) !important;
        --color-sidebars-background: var(--vr-sidebar-bg) !important;
        --color-v3-surface: var(--vr-sidebar-bg) !important;
        --color-v3-surface-container: var(--vr-sidebar-bg) !important;
        --color-v3-surface-container-low: var(--vr-sidebar-bg) !important;
        --mat-sys-surface: var(--vr-sidebar-bg) !important;
        --mat-sys-surface-container: var(--vr-sidebar-bg) !important;
        --mat-sys-surface-container-low: var(--vr-sidebar-bg) !important;
        --gm3-sys-color-surface: var(--vr-sidebar-bg) !important;
        background: var(--vr-sidebar-bg) !important;
        background-color: var(--vr-sidebar-bg) !important;
        color: var(--vr-text) !important;
        z-index: 85 !important;
      }
      [data-vr-sidebar="1"], .mat-drawer-opened {
        box-shadow: 8px 0 36px rgba(0, 0, 0, 0.56) !important;
        border-right: 1px solid var(--vr-border) !important;
      }
      [data-vr-sidebar="right"], ms-run-settings, ms-right-side-panel {
        box-shadow: -8px 0 36px rgba(0, 0, 0, 0.56) !important;
        border-left: 1px solid var(--vr-border) !important;
        border-right: none !important;
      }
      .mat-drawer-backdrop.mat-drawer-shown {
        background-color: rgba(0, 0, 0, 0.54) !important;
        z-index: 75 !important;
      }
      [data-vr-sidebar="1"] a, [data-vr-sidebar="1"] button, [data-vr-sidebar="1"] span,
      ms-navbar a, ms-navbar button, ms-navbar span,
      nav a, nav button, nav span,
      mat-sidenav a, mat-sidenav button, mat-sidenav span,
      .mat-drawer a, .mat-drawer button, .mat-drawer span,
      ms-run-settings label, ms-run-settings span, ms-run-settings button,
      ms-run-settings p, ms-run-settings input {
        color: var(--vr-text) !important;
      }
      [data-vr-sidebar="1"] a.active,
      [data-vr-sidebar="1"] [aria-current="page"],
      ms-navbar a.active, nav a.active, .mat-drawer a.active {
        background: var(--vr-accent-soft) !important;
        border: 1px solid var(--vr-border-soft) !important;
        border-radius: 6px !important;
      }

      /* Trang History / Library */
      [data-vr-history-card="1"],
      ms-library mat-card, ms-my-library mat-card,
      ms-library .mat-mdc-card, ms-my-library .mat-mdc-card,
      ms-prompt-card, .prompt-card, .library-card {
        background: var(--vr-card) !important;
        background-color: var(--vr-card) !important;
        border: 1px solid var(--vr-border) !important;
        border-radius: 8px !important;
        box-shadow: 0 5px 22px rgba(0, 0, 0, 0.24), inset 0 0 0 3px transparent, inset 0 0 0 4px var(--vr-border-soft) !important;
        color: var(--vr-text) !important;
        transition: border-color 0.18s ease, transform 0.16s ease !important;
      }
      [data-vr-history-card="1"]:hover { border-color: var(--vr-accent) !important; }
      [data-vr-history-card="1"] *, ms-prompt-card * { color: var(--vr-text) !important; }
      [data-vr-history-card="1"] a, [data-vr-history-card="1"] h2, [data-vr-history-card="1"] h3,
      [data-vr-history-card="1"] .title, [data-vr-history-card="1"] .name {
        font-family: var(--vr-chat-font) !important;
      }
      [data-vr-history-search="1"] {
        background: var(--vr-card) !important;
        border: 1px solid var(--vr-border) !important;
        border-radius: 6px !important;
        color: var(--vr-text) !important;
      }
      [data-vr-history-search="1"] input {
        color: var(--vr-text) !important;
        font-family: var(--vr-chat-font) !important;
      }
      [data-vr-history-search="1"] input::placeholder { color: var(--vr-muted) !important; font-style: italic !important; }
      [data-vr-history-tabs="1"] {
        background: var(--vr-card) !important;
        border: 1px solid var(--vr-border) !important;
        border-radius: 999px !important;
      }
      [data-vr-history-tabs="1"] button, [data-vr-history-tabs="1"] a {
        color: var(--vr-text) !important;
        font-family: var(--vr-menu-font) !important;
        font-style: italic !important;
      }
      [data-vr-history-tabs="1"] [aria-selected="true"],
      [data-vr-history-tabs="1"] [aria-pressed="true"],
      [data-vr-history-tabs="1"] .active,
      [data-vr-history-tabs="1"] .selected {
        background: var(--vr-accent-soft) !important;
        color: var(--vr-accent) !important;
        border: 1px solid var(--vr-border) !important;
      }
      [data-vr-history-heading="1"] {
        font-family: var(--vr-menu-font) !important;
        font-style: italic !important;
        color: var(--vr-text) !important;
        text-shadow: 0 2px 14px var(--vr-glow);
      }

      /* Thanh tiêu đề trên cùng */
      ms-playground-toolbar, ms-toolbar, ms-header, header, .toolbar-container {
        background: var(--vr-top-grad) !important;
        border-bottom: 1px solid var(--vr-border-soft) !important;
        color: var(--vr-text) !important;
      }
      ms-playground-toolbar > *, ms-toolbar > *, ms-header > *, header > *, .toolbar-container > * {
        background-color: transparent !important;
      }
      ms-playground-toolbar h1, ms-toolbar h1, ms-toolbar .title, ms-toolbar input {
        font-family: var(--vr-menu-font) !important;
        font-style: italic !important;
        color: var(--vr-text) !important;
      }
      ms-playground-toolbar button, ms-toolbar button,
      ms-prompt-input-wrapper button:not(.vr-run-btn) {
        color: var(--vr-text) !important;
      }
      ms-playground-toolbar button, ms-toolbar button { background: var(--vr-accent-soft) !important; }
      ms-app, ms-playground-toolbar, ms-toolbar, ms-chat-turn, ms-prompt-input-wrapper, ms-prompt-box {
        color: var(--vr-text) !important;
      }
      .material-symbols-outlined, .material-icons, .google-symbols, mat-icon {
        font-family: 'Material Symbols Outlined', 'Material Icons', 'Google Symbols' !important;
        font-style: normal !important;
      }

      /* Ép chữ đen cực rõ trên Light Mode để không bị màu tối gốc của GGAI làm mờ */
      body.vr-light-mode ms-chat-turn strong,
      body.vr-light-mode ms-chat-turn b,
      body.vr-light-mode ms-chat-turn em,
      body.vr-light-mode ms-chat-turn i,
      body.vr-light-mode ms-chat-turn a,
      body.vr-light-mode ms-chat-turn span:not(.vr-meta-right):not(.vr-user-tag):not(.vr-meta-left):not(.material-symbols-outlined),
      body.vr-light-mode ms-playground-toolbar *,
      body.vr-light-mode ms-toolbar * {
        color: #111111 !important;
      }
      body.vr-light-mode ms-chat-turn h1,
      body.vr-light-mode ms-chat-turn h2,
      body.vr-light-mode ms-chat-turn h3 {
        color: var(--vr-accent) !important;
      }
      body.vr-light-mode #vr-dock-stage { background: rgba(158, 27, 70, 0.06); }

      /* Nút 3 chấm & Menu Material */
      ms-chat-turn-options, ms-chat-turn-options > div,
      ms-chat-turn .actions-container, ms-chat-turn .actions,
      ms-chat-turn .turn-options, ms-chat-turn .chat-turn-options,
      ms-chat-turn .hover-actions, ms-chat-turn .turn-actions, ms-chat-turn .turn-footer {
        background: transparent !important;
        background-color: transparent !important;
        box-shadow: none !important;
        border: none !important;
      }
      ms-chat-turn-options button,
      ms-chat-turn .actions-container button,
      ms-chat-turn .turn-options button,
      ms-chat-turn button.toggle-edit-button,
      ms-chat-turn button.rerun-button,
      ms-chat-turn button[aria-haspopup="menu"],
      [data-vr-history-card="1"] button[aria-haspopup="menu"] {
        color: var(--vr-text) !important;
        background: var(--vr-btn-bg) !important;
        border: 1px solid var(--vr-border) !important;
        border-radius: 5px !important;
        opacity: 0.95 !important;
      }
      ms-chat-turn-options button:hover,
      ms-chat-turn .actions-container button:hover,
      ms-chat-turn button[aria-haspopup="menu"]:hover {
        background: var(--vr-btn-hover) !important;
        color: var(--vr-btn-hover-text) !important;
        opacity: 1 !important;
      }
      ms-chat-turn-options button .material-symbols-outlined,
      ms-chat-turn-options button mat-icon,
      ms-chat-turn-options button span,
      ms-chat-turn-options button svg,
      ms-chat-turn .actions-container button .material-symbols-outlined,
      ms-chat-turn .actions-container button mat-icon,
      ms-chat-turn button[aria-haspopup="menu"] .material-symbols-outlined,
      ms-chat-turn button[aria-haspopup="menu"] mat-icon {
        color: inherit !important;
        fill: currentColor !important;
        opacity: 1 !important;
      }

      .mat-mdc-menu-panel, .mat-mdc-select-panel, .mat-mdc-dialog-surface, .mdc-dialog__surface {
        background: var(--vr-menu-bg) !important;
        color: var(--vr-text) !important;
        border: 1px solid var(--vr-border) !important;
        border-radius: 6px !important;
        box-shadow: 0 12px 34px rgba(0, 0, 0, 0.42), 0 0 18px var(--vr-glow) !important;
      }
      .mat-mdc-menu-item, .mat-mdc-option,
      .mat-mdc-menu-item .mdc-list-item__primary-text,
      .mat-mdc-menu-item .material-symbols-outlined,
      .mat-mdc-menu-item mat-icon,
      .mat-mdc-menu-item span {
        color: var(--vr-text) !important;
        opacity: 1 !important;
      }
      .mat-mdc-menu-item:hover, .mat-mdc-option:hover { background: var(--vr-accent-soft) !important; }

      /* Khung tin nhắn */
      ms-chunk-editor, section.chunk-editor, section.chunk-editor-main,
      ms-prompt-renderer, ms-chat-session, ms-autoscroll-container,
      .chat-view-container, .chat-container, .conversation-container,
      .turns-container, .chat-session-content {
        padding-top: 0 !important;
        margin-top: 0 !important;
      }
      ms-playground-toolbar, ms-toolbar { position: relative !important; z-index: 25 !important; }

      ms-chat-turn {
        display: block !important;
        max-width: var(--vr-chat-width) !important;
        margin: 16px auto !important;
        padding: 0 10px 0 8px !important;
        box-sizing: border-box !important;
        background: transparent !important;
        contain: layout style;
      }
      ms-chat-turn > div { background: transparent !important; border: none !important; box-shadow: none !important; padding: 0 !important; }
      ms-chat-turn .chat-turn-container {
        display: block !important;
        background: var(--vr-card) !important;
        border: 1px solid var(--vr-border) !important;
        outline: 1px solid var(--vr-border-soft) !important;
        outline-offset: -5px !important;
        border-radius: 12px !important;
        box-shadow: none !important;
        padding: 15px 18px !important;
        position: relative !important;
      }
      ms-chat-turn[data-vr-role="user"] .chat-turn-container {
        background: var(--vr-card-user) !important;
        border-left: 3px solid var(--vr-accent) !important;
      }
      ms-chat-turn .chat-turn-container > div:not(.vr-turn-bar),
      ms-chat-turn .turn-content, ms-chat-turn .model-prompt-container,
      ms-chat-turn .user-prompt-container, ms-chat-turn .prompt-container,
      ms-chat-turn ms-prompt-chunk, ms-chat-turn ms-text-chunk {
        background: transparent !important;
        background-color: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }

      ms-chat-turn ms-text-chunk, ms-chat-turn ms-cmark-node, ms-chat-turn .turn-content,
      ms-chat-turn p, ms-chat-turn li, ms-chat-turn blockquote, ms-chat-turn td, ms-chat-turn th {
        font-family: var(--vr-chat-font) !important;
        font-size: var(--vr-chat-size) !important;
        line-height: var(--vr-chat-lh) !important;
        color: var(--vr-text) !important;
      }
      ms-chat-turn[data-vr-role="user"] ms-text-chunk,
      ms-chat-turn[data-vr-role="user"] ms-cmark-node,
      ms-chat-turn[data-vr-role="user"] .turn-content,
      ms-chat-turn[data-vr-role="user"] p,
      ms-chat-turn[data-vr-role="user"] li {
        font-family: var(--vr-user-font) !important;
        font-size: calc(var(--vr-chat-size) - 1.5px) !important;
        font-weight: 600 !important;
        line-height: 1.62 !important;
      }
      ms-chat-turn h1, ms-chat-turn h2, ms-chat-turn h3 {
        font-family: var(--vr-chat-font) !important;
        color: var(--vr-accent) !important;
        font-weight: 600 !important;
      }
      ms-chat-turn blockquote {
        border-left: 2.5px solid var(--vr-accent) !important;
        background: var(--vr-accent-soft) !important;
        padding: 8px 14px !important;
        font-style: italic !important;
        margin: 10px 0 !important;
        border-radius: 0 6px 6px 0 !important;
      }
      ms-chat-turn hr { border: none !important; height: 1px !important; background: var(--vr-border) !important; margin: 16px 0 !important; }
      ms-chat-turn :not(pre) > code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
        background: rgba(128, 128, 128, 0.16) !important;
        color: var(--vr-text) !important;
        padding: 1px 5px !important;
        border-radius: 3px !important;
      }
      ms-chat-turn ms-code-block, ms-chat-turn .code-block-container {
        background: rgba(128, 128, 128, 0.08) !important;
        border: 1px solid var(--vr-border-soft) !important;
        border-radius: 6px !important;
      }
      ms-chat-turn pre, ms-chat-turn pre code, ms-chat-turn pre code * {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
        background: transparent !important;
        background-color: transparent !important;
      }
      ms-chat-turn pre, ms-chat-turn pre code { color: var(--vr-text) !important; }

      /* Bộ đếm lượt */
      .vr-turn-bar {
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
        gap: 8px; width: 100%; margin-bottom: 10px; padding-bottom: 6px;
        border-bottom: 1px solid var(--vr-border-soft);
        font-family: var(--vr-menu-font) !important; user-select: none;
      }
      body.vr-hide-turn-stats .vr-turn-bar { display: none !important; }
      .vr-meta-left {
        font-size: 13px; font-style: italic; color: var(--vr-muted);
        padding: 1px 9px; border: 1px dashed var(--vr-border-soft); border-radius: 999px;
      }
      .vr-meta-right {
        font-size: 13.5px; font-style: italic; font-weight: 600; color: var(--vr-accent);
        padding: 1px 11px; border: 1px solid var(--vr-border); border-radius: 999px;
        background: var(--vr-accent-soft);
      }
      .vr-user-tag { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--vr-accent); font-weight: 600; }

      /* Thanh prompt & nút Run */
      ms-prompt-input-wrapper, ms-prompt-box, section.chunk-editor-main > footer {
        position: sticky !important; bottom: 0 !important; z-index: 30 !important;
        background: var(--vr-bot-grad) !important; padding-top: 4px !important;
      }
      body.vr-editing-turn ms-prompt-input-wrapper,
      body.vr-editing-turn ms-prompt-box,
      body.vr-editing-turn section.chunk-editor-main > footer { display: none !important; }
      .vr-prompt-filigree {
        max-width: var(--vr-chat-width); margin: 0 auto 2px auto; height: 20px;
        display: flex; align-items: center; justify-content: center;
        color: var(--vr-accent); opacity: 0.88; pointer-events: none;
        filter: drop-shadow(0 0 6px var(--vr-glow));
      }
      ms-prompt-input-wrapper .prompt-input-wrapper-container,
      ms-prompt-box .prompt-box-container {
        background: transparent !important; border: none !important; box-shadow: none !important;
        max-width: var(--vr-chat-width) !important; margin: 0 auto 4px auto !important;
      }
      ms-prompt-input-wrapper ms-autosize-textarea, ms-prompt-box ms-autosize-textarea,
      ms-prompt-input-wrapper .text-wrapper { position: relative !important; width: 100% !important; min-height: 44px !important; }
      ms-prompt-input-wrapper textarea, ms-prompt-box textarea {
        position: relative !important; z-index: 2 !important; background: transparent !important;
        font-family: 'Dancing Script', 'Cormorant Garamond', cursive !important;
        font-size: 22px !important; line-height: 1.45 !important; min-height: 42px !important;
        width: 100% !important; padding: 4px !important;
        color: var(--vr-text) !important; caret-color: var(--vr-accent) !important;
      }
      ms-chat-turn ms-autosize-textarea, ms-chat-turn textarea {
        font-family: 'Nunito', sans-serif !important; font-size: var(--vr-chat-size) !important;
        font-weight: 500 !important; line-height: 1.65 !important;
        color: var(--vr-text) !important; caret-color: var(--vr-accent) !important; background: transparent !important;
      }
      ms-chat-turn .vr-custom-ph { display: none !important; }
      ms-prompt-input-wrapper textarea::placeholder, ms-prompt-box textarea::placeholder { color: transparent !important; opacity: 0 !important; }
      .vr-custom-ph {
        position: absolute !important; left: 4px !important; right: 4px !important; top: 0 !important; bottom: 0 !important;
        z-index: 1 !important; display: flex !important; align-items: center !important;
        pointer-events: none !important; user-select: none !important;
        font-family: 'Great Vibes', 'Dancing Script', cursive !important; font-size: 25px !important;
        line-height: 1.35 !important; color: var(--vr-muted) !important; opacity: 0.92;
        transition: opacity 0.12s ease; white-space: nowrap; overflow: visible;
      }
      ms-prompt-input-wrapper button:not(.vr-run-btn) {
        background: var(--vr-accent-soft) !important; border: 1px solid var(--vr-border-soft) !important;
      }

      button.vr-run-btn {
        position: relative !important; display: inline-flex !important; align-items: center !important; justify-content: center !important;
        min-width: 108px !important; height: 36px !important; padding: 0 18px !important; border-radius: 999px !important;
        background: var(--vr-btn-bg) !important; border: 1px solid var(--vr-border) !important;
        box-shadow: 0 0 12px var(--vr-glow) !important; font-size: 0 !important; line-height: 1 !important; overflow: hidden !important;
        transition: background 0.18s ease, box-shadow 0.18s ease !important;
      }
      button.vr-run-btn > * { position: absolute !important; opacity: 0 !important; width: 0 !important; height: 0 !important; overflow: hidden !important; pointer-events: none !important; }
      button.vr-run-btn::after {
        content: attr(data-vr-label); font-family: var(--vr-menu-font) !important; font-style: italic !important;
        font-size: 15.5px !important; font-weight: 600 !important; letter-spacing: 0.03em !important;
        color: var(--vr-text) !important; white-space: nowrap !important; pointer-events: none !important;
      }
      button.vr-run-btn:hover:not(:disabled) {
        background: var(--vr-btn-hover) !important; border-color: var(--vr-btn-hover) !important;
        box-shadow: 0 0 20px var(--vr-glow) !important;
      }
      button.vr-run-btn:hover:not(:disabled)::after { color: var(--vr-btn-hover-text) !important; }
      button.vr-run-btn[data-vr-state="running"] {
        background: var(--vr-warn-bg) !important; border: 1px dashed var(--vr-warn-border) !important;
        animation: vrNeonPulse 2s ease-in-out infinite !important;
      }
      button.vr-run-btn[data-vr-state="running"]::after { color: var(--vr-warn-text) !important; }
      button.vr-run-btn[data-vr-armed="1"] { border-style: solid !important; }
      @keyframes vrNeonPulse {
        0%, 100% { opacity: 0.86; box-shadow: 0 0 10px var(--vr-glow); }
        50% { opacity: 1; box-shadow: 0 0 22px var(--vr-glow); }
      }

      /* Floating Stats, Theme Orb & Music Orb */
      #vr-float-stats {
        position: fixed; top: 60px; right: 14px; z-index: 9500; display: none;
        align-items: center; gap: 9px; padding: 5px 12px; border-radius: 999px;
        background: var(--vr-menu-bg); border: 1px solid var(--vr-border);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.30), 0 0 12px var(--vr-glow);
        color: var(--vr-text); font-family: var(--vr-menu-font); font-style: italic; font-size: 13.5px; user-select: none;
      }
      #vr-float-stats.vr-show { display: inline-flex; }
      #vr-float-stats b { color: var(--vr-accent); font-weight: 600; font-style: normal; }

      #vr-orb, #vr-music-orb {
        position: fixed; top: 14px; z-index: 9990; width: 38px; height: 38px; border-radius: 50%;
        background: var(--vr-menu-bg); border: 1px solid var(--vr-border);
        box-shadow: 0 3px 14px rgba(0, 0, 0, 0.32), 0 0 12px var(--vr-glow), inset 0 0 0 3px var(--vr-border-soft);
        color: var(--vr-accent); display: flex; align-items: center; justify-content: center;
        cursor: grab; touch-action: none; user-select: none; font-family: var(--vr-menu-font); font-size: 17px;
        transition: background 0.18s ease, color 0.18s ease, opacity 0.18s ease;
      }
      #vr-orb:hover, #vr-music-orb:hover { background: var(--vr-btn-hover); color: var(--vr-btn-hover-text); }
      #vr-orb.vr-dragging, #vr-music-orb.vr-dragging { cursor: grabbing; }
      #vr-music-orb.vr-music-off { opacity: 0.62; color: var(--vr-muted); box-shadow: 0 3px 10px rgba(0, 0, 0, 0.24); }
      #vr-music-orb.vr-music-on { animation: vrOrbGlow 3.2s ease-in-out infinite; }
      @keyframes vrOrbGlow {
        0%, 100% { box-shadow: 0 3px 12px rgba(0, 0, 0, 0.32), 0 0 10px var(--vr-glow), inset 0 0 0 3px var(--vr-border-soft); }
        50% { box-shadow: 0 3px 16px rgba(0, 0, 0, 0.42), 0 0 22px var(--vr-glow), inset 0 0 0 3px var(--vr-border); }
      }

      /* Khung phát nhạc nổi */
      #vr-music-dock {
        position: fixed; z-index: 9985; width: min(334px, 92vw); border-radius: 10px; overflow: hidden;
        background: var(--vr-menu-bg); border: 1px solid var(--vr-border);
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.48), 0 0 20px var(--vr-glow);
        color: var(--vr-text); font-family: var(--vr-menu-font) !important;
        transition: opacity 0.22s ease, transform 0.22s ease;
      }
      #vr-music-dock * { box-sizing: border-box; font-family: var(--vr-menu-font); }
      #vr-music-dock.vr-dock-hidden { opacity: 0 !important; pointer-events: none !important; transform: translate3d(0, 120vh, 0) !important; }
      .vr-dock-head {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 7px 9px;
        background: var(--vr-ribbon); border-bottom: 1px solid var(--vr-border-soft);
        cursor: grab; touch-action: none; user-select: none;
      }
      .vr-dock-head.vr-dragging { cursor: grabbing; }
      .vr-dock-label { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1; font-size: 13.5px; font-style: italic; font-weight: 600; color: var(--vr-text); }
      .vr-dock-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--vr-accent); box-shadow: 0 0 8px var(--vr-glow); flex-shrink: 0; }
      #vr-dock-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .vr-dock-actions { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .vr-dock-actions button, .vr-dock-actions a {
        width: 24px; height: 24px; border-radius: 4px; border: 1px solid var(--vr-border-soft);
        background: var(--vr-btn-bg); color: var(--vr-text); font-size: 12px; text-decoration: none;
        cursor: pointer; display: inline-flex; align-items: center; justify-content: center; padding: 0;
      }
      .vr-dock-actions button:hover, .vr-dock-actions a:hover { background: var(--vr-btn-hover); color: var(--vr-btn-hover-text); }
      #vr-dock-stage { padding: 8px; background: rgba(8, 3, 6, 0.28); }
      #vr-dock-stage iframe { display: block; width: 100%; border: none; border-radius: 8px; background: #0d070a; }
      .vr-audio-box { display: flex; flex-direction: column; gap: 8px; padding: 6px 4px 2px; }
      .vr-audio-box audio { width: 100%; height: 36px; border-radius: 6px; }
      .vr-audio-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; font-style: italic; color: var(--vr-muted); }
      .vr-dock-quick { display: flex; gap: 5px; padding: 0 8px 8px; overflow-x: auto; scrollbar-width: none; }
      .vr-dock-quick::-webkit-scrollbar { display: none; }
      .vr-dock-quick:empty { display: none; }
      .vr-qpill {
        flex-shrink: 0; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        padding: 3px 9px; border-radius: 999px; border: 1px solid var(--vr-border-soft);
        background: var(--vr-card); color: var(--vr-muted); font-size: 12px; font-style: italic; cursor: pointer;
      }
      .vr-qpill:hover { color: var(--vr-text); border-color: var(--vr-accent); }
      .vr-qpill.vr-active { background: var(--vr-accent-soft); color: var(--vr-accent); border-color: var(--vr-accent); }

      /* Menu chính */
      #vr-menu {
        position: fixed; z-index: 9995; width: min(392px, 94vw); max-height: min(84vh, 740px);
        display: none; flex-direction: column; border-radius: 8px; overflow: hidden;
        background: var(--vr-menu-bg); border: 1px solid var(--vr-border);
        box-shadow: 0 20px 56px rgba(0, 0, 0, 0.50), 0 0 24px var(--vr-glow);
        color: var(--vr-text); font-family: var(--vr-menu-font) !important;
      }
      #vr-menu.vr-open { display: flex; }
      #vr-menu * { font-family: var(--vr-menu-font); box-sizing: border-box; }

      #vr-cover {
        position: relative; height: 158px; flex-shrink: 0; overflow: hidden;
        background: var(--vr-base-grad); cursor: grab; touch-action: none; user-select: none;
        display: flex; flex-direction: column; justify-content: flex-end; padding: 12px 16px 11px;
      }
      #vr-cover.vr-dragging { cursor: grabbing; }
      #vr-cover-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 40%; z-index: 0; opacity: 0; pointer-events: none; transition: opacity 0.28s ease; }
      #vr-cover::before { content: ''; position: absolute; inset: 0; z-index: 1; background: var(--vr-cover-scrim); pointer-events: none; }
      .vr-cover-tools { position: absolute; top: 8px; right: 10px; z-index: 3; display: flex; gap: 6px; }
      .vr-cover-tools button {
        width: 24px; height: 24px; border-radius: 4px; border: 1px solid rgba(255, 240, 245, 0.42);
        background: rgba(20, 6, 12, 0.56); color: #FFF2F6; font-size: 12px; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; padding: 0;
      }
      .vr-cover-tools button:hover { background: rgba(20, 6, 12, 0.88); }
      .vr-cover-caption { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
      #vr-cover-title {
        font-family: var(--vr-menu-script) !important; font-size: 40px; line-height: 0.94; font-weight: 400;
        color: var(--vr-cover-text); text-shadow: 0 2px 14px rgba(0, 0, 0, 0.55), 0 0 18px var(--vr-glow); padding-top: 4px;
      }
      #vr-cover-stat { font-size: 12px; font-style: italic; color: var(--vr-cover-text); opacity: 0.92; letter-spacing: 0.04em; text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5); }

      .vr-ribbon {
        display: grid; grid-template-columns: repeat(5, 1fr); background: var(--vr-ribbon);
        border-top: 1px solid var(--vr-border); border-bottom: 1px solid var(--vr-border);
        box-shadow: inset 0 1px 0 var(--vr-border-soft), inset 0 -1px 0 var(--vr-border-soft); flex-shrink: 0;
      }
      .vr-tab {
        border: none; border-right: 1px solid var(--vr-border-soft); background: transparent; color: var(--vr-muted);
        font-size: 12.5px; font-style: italic; font-weight: 600; padding: 8px 2px; white-space: nowrap; cursor: pointer;
      }
      .vr-tab:last-child { border-right: none; }
      .vr-tab:hover { color: var(--vr-text); background: var(--vr-accent-soft); }
      .vr-tab.vr-active { color: var(--vr-text); background: var(--vr-accent-soft); box-shadow: inset 0 -2px 0 var(--vr-accent); }

      .vr-body { padding: 13px 15px 16px; overflow-y: auto; flex: 1; scrollbar-width: thin; scrollbar-color: var(--vr-border) transparent; }
      .vr-pane { display: none; }
      .vr-pane.vr-active { display: block; }
      .vr-sec { margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid var(--vr-border-soft); }
      .vr-sec:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
      .vr-sec-title { display: flex; align-items: baseline; justify-content: space-between; font-size: 15px; font-style: italic; font-weight: 600; color: var(--vr-text); margin-bottom: 8px; }
      .vr-sec-title small { font-size: 12.5px; font-weight: 400; color: var(--vr-muted); }

      .vr-theme-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      .vr-theme-card { position: relative; border: 1px solid var(--vr-border); border-radius: 5px; background: var(--vr-card); overflow: hidden; cursor: pointer; text-align: left; }
      .vr-theme-card[data-mode="light"] { grid-column: 1 / -1; }
      .vr-theme-card:hover { border-color: var(--vr-accent); }
      .vr-theme-card.vr-selected { border: 1.5px solid var(--vr-accent); box-shadow: 0 0 0 2px var(--vr-accent-soft), 0 0 12px var(--vr-glow); }
      .vr-theme-thumb { position: relative; height: 56px; background: var(--vr-accent-soft); overflow: hidden; border-bottom: 1px solid var(--vr-border-soft); }
      .vr-theme-card[data-mode="light"] .vr-theme-thumb { height: 64px; }
      .vr-theme-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: center 40%; display: block; opacity: 0; transition: opacity 0.22s ease; }
      .vr-theme-num { position: absolute; top: 4px; left: 5px; font-size: 10.5px; font-style: italic; padding: 1px 5px; background: rgba(16, 4, 9, 0.72); color: #FFF0F4; border-radius: 2px; pointer-events: none; }
      .vr-theme-pick {
        position: absolute; bottom: 4px; right: 4px; padding: 1px 6px; font-size: 11px; font-style: italic;
        border: 1px solid rgba(255, 240, 246, 0.45); border-radius: 3px; background: rgba(20, 6, 12, 0.74); color: #FFF2F6; cursor: pointer;
      }
      .vr-theme-pick:hover { background: rgba(20, 6, 12, 0.94); }
      .vr-theme-info { padding: 5px 8px 6px; }
      .vr-theme-name { font-size: 13.5px; font-weight: 600; color: var(--vr-text); line-height: 1.15; }
      .vr-theme-sub { font-size: 11.5px; font-style: italic; color: var(--vr-muted); }

      .vr-chips { display: flex; flex-wrap: wrap; gap: 5px; }
      .vr-chip { padding: 4px 9px; border: 1px solid var(--vr-border); border-radius: 4px; background: var(--vr-card); color: var(--vr-text); font-size: 13px; font-style: italic; cursor: pointer; }
      .vr-chip:hover { border-color: var(--vr-accent); background: var(--vr-accent-soft); }
      .vr-chip.vr-selected { background: var(--vr-btn-hover); color: var(--vr-btn-hover-text); border-color: var(--vr-btn-hover); }

      .vr-music-list { display: flex; flex-direction: column; gap: 6px; }
      .vr-music-item {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 9px;
        border-radius: 5px; border: 1px solid var(--vr-border-soft); background: var(--vr-card); cursor: pointer;
        transition: border-color 0.16s ease, background 0.16s ease;
      }
      .vr-music-item:hover { border-color: var(--vr-accent); background: var(--vr-accent-soft); }
      .vr-music-item.vr-playing { border-color: var(--vr-accent); background: var(--vr-accent-soft); box-shadow: 0 0 10px var(--vr-glow); }
      .vr-music-item-main { min-width: 0; flex: 1; }
      .vr-music-item-title { font-size: 13.5px; font-weight: 600; color: var(--vr-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .vr-music-item-sub { font-size: 11.5px; font-style: italic; color: var(--vr-muted); }
      .vr-music-del {
        width: 22px; height: 22px; border-radius: 4px; border: 1px solid var(--vr-border-soft);
        background: transparent; color: var(--vr-muted); font-size: 11px; cursor: pointer; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .vr-music-del:hover { background: var(--vr-warn-bg); color: var(--vr-warn-text); border-color: var(--vr-warn-border); }

      .vr-input, .vr-select {
        width: 100%; padding: 6px 9px; border: 1px solid var(--vr-border); border-radius: 4px;
        background: var(--vr-card); color: var(--vr-text); font-size: 14px; outline: none;
      }
      .vr-input:focus, .vr-select:focus { border-color: var(--vr-accent); }
      @media (max-width: 600px) { .vr-input, .vr-select { font-size: 15.5px; } }
      .vr-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
      .vr-btn {
        padding: 6px 11px; border: 1px solid var(--vr-border); border-radius: 4px;
        background: var(--vr-btn-bg); color: var(--vr-text); font-size: 13.5px; font-style: italic; font-weight: 600;
        cursor: pointer; white-space: nowrap;
      }
      .vr-btn:hover { background: var(--vr-btn-hover); color: var(--vr-btn-hover-text); border-color: var(--vr-btn-hover); }
      .vr-range { width: 100%; accent-color: var(--vr-accent); height: 4px; cursor: pointer; }
      .vr-check-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 5px 0; font-size: 14px; }
      .vr-check-row small { display: block; font-size: 12px; font-style: italic; color: var(--vr-muted); }
      .vr-check-row input[type="checkbox"] { width: 17px; height: 17px; accent-color: var(--vr-accent); cursor: pointer; flex-shrink: 0; }

      .vr-stat-strip { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--vr-border); border-radius: 4px; background: var(--vr-card); }
      .vr-stat-cell { padding: 9px 6px; text-align: center; border-right: 1px solid var(--vr-border-soft); }
      .vr-stat-cell:last-child { border-right: none; }
      .vr-stat-cell b { display: block; font-size: 17px; color: var(--vr-accent); }
      .vr-stat-cell span { font-size: 12px; font-style: italic; color: var(--vr-muted); }
      #vr-img-status, .vr-note { font-size: 12px; font-style: italic; color: var(--vr-muted); margin-top: 6px; line-height: 1.45; }

      #vr-toast {
        position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(16px); z-index: 9999;
        padding: 7px 16px; border: 1px solid var(--vr-border); border-radius: 999px; background: var(--vr-menu-bg);
        color: var(--vr-text); font-family: var(--vr-menu-font); font-style: italic; font-size: 14px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.40), 0 0 14px var(--vr-glow);
        opacity: 0; pointer-events: none; transition: all 0.22s ease;
      }
      #vr-toast.vr-show { opacity: 1; transform: translateX(-50%) translateY(0); }
    `;
    document.head.appendChild(style);
  }

  let toastTimer = null;
  function toast(msg) {
    let el = document.getElementById('vr-toast');
    if (!el) { el = document.createElement('div'); el.id = 'vr-toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('vr-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('vr-show'), 2500);
  }

  /* =========================================================================
   * 7. XÓA LỚP PHỦ GGAI & ĐỒNG BỘ SIDEBAR / HISTORY
   * ========================================================================= */
  function tagSidebarsAndHistory() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    document.querySelectorAll('[data-vr-sidebar="1"]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right <= 60 || r.width < 120) el.removeAttribute('data-vr-sidebar');
    });
    const navAnchor = document.querySelector('a[href*="/library"], a[href*="/history"], a[href*="/prompts/new_chat"], a[href*="/apps"]');
    if (navAnchor && !navAnchor.closest('#vr-menu, #vr-music-dock')) {
      let cur = navAnchor.parentElement;
      let best = null;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const r = cur.getBoundingClientRect();
        if (r.height >= vh * 0.65 && r.width >= 150 && r.width <= Math.min(340, vw - 40) && r.left >= -20 && r.right > 60) best = cur;
        cur = cur.parentElement;
      }
      if (best) {
        best.setAttribute('data-vr-sidebar', '1');
        best.style.removeProperty('background');
        best.style.removeProperty('background-color');
      }
    }

    const isHistoryPage = /\/(library|history)/i.test(location.pathname) || !!document.querySelector('ms-library, ms-my-library, ms-history');
    if (isHistoryPage || document.querySelector('input[placeholder*="Search" i]')) {
      document.querySelectorAll('h1, h2').forEach((h) => {
        if (h.closest('#vr-menu, #vr-music-dock, [data-vr-sidebar]')) return;
        if (/^(history|my library|library)$/i.test((h.textContent || '').trim())) h.setAttribute('data-vr-history-heading', '1');
      });
      document.querySelectorAll('input[placeholder*="Search" i], input[aria-label*="Search" i]').forEach((inp) => {
        if (inp.closest('#vr-menu, #vr-music-dock, [data-vr-sidebar]')) return;
        const box = inp.closest('.mat-mdc-form-field, .search-bar, .search-container, [class*="search" i]') || inp.parentElement;
        if (box && !box.closest('[data-vr-sidebar]')) box.setAttribute('data-vr-history-search', '1');
      });
      document.querySelectorAll('button, a').forEach((btn) => {
        if (btn.closest('#vr-menu, #vr-music-dock, [data-vr-sidebar]')) return;
        if (/^my files$/i.test((btn.textContent || '').trim())) {
          const grp = btn.parentElement && btn.parentElement.parentElement && btn.parentElement.children.length >= 2
            ? btn.parentElement : btn.closest('[role="tablist"], mat-button-toggle-group');
          if (grp) grp.setAttribute('data-vr-history-tabs', '1');
        }
      });
      const candidates = document.querySelectorAll('a[href*="/prompts/"], tr, mat-card, .mat-mdc-card, [class*="card" i], [class*="item" i]');
      candidates.forEach((node) => {
        if (node.closest('#vr-menu, #vr-music-dock, [data-vr-sidebar], ms-chat-turn, ms-toolbar, ms-playground-toolbar')) return;
        if (!/(updated|created by|ago|yesterday|days|weeks|months|hours|minutes)/i.test(node.textContent || '')) return;
        const card = node.closest('mat-card, .mat-mdc-card, ms-prompt-card, li, tr') || node;
        if (card.hasAttribute('data-vr-history-card') || card.closest('[data-vr-history-card]')) return;
        const r = card.getBoundingClientRect();
        if (r.width >= 220 && r.width <= vw - 12 && r.height >= 64 && r.height <= 260) card.setAttribute('data-vr-history-card', '1');
      });
    }
  }

  function snipeBackgroundBlockers() {
    tagSidebarsAndHistory();
    if (!document.elementsFromPoint) return;
    const w = window.innerWidth, h = window.innerHeight;
    const pts = [
      [10, Math.round(h * 0.30)], [10, Math.round(h * 0.68)],
      [w - 10, Math.round(h * 0.30)], [w - 10, Math.round(h * 0.68)],
      [Math.round(w * 0.50), 110], [Math.round(w * 0.32), Math.round(h * 0.48)],
      [Math.round(w * 0.68), Math.round(h * 0.48)], [Math.round(w * 0.50), Math.round(h * 0.78)]
    ];
    const skipSel = [
      '#vr-bg-stage', '#vr-bg-stage *', '#vr-menu', '#vr-menu *', '#vr-music-dock', '#vr-music-dock *',
      '#vr-orb', '#vr-music-orb', '#vr-float-stats', '#vr-toast',
      '.chat-turn-container', '.chat-turn-container *',
      '[data-vr-sidebar]', '[data-vr-sidebar] *', '[data-vr-history-card]', '[data-vr-history-card] *',
      '[data-vr-history-search]', '[data-vr-history-search] *', '[data-vr-history-tabs]', '[data-vr-history-tabs] *',
      'ms-playground-toolbar', 'ms-toolbar', 'header', 'ms-navbar', 'ms-navbar *',
      'ms-sidenav', 'ms-sidenav *', 'ms-nav-rail', 'ms-nav-rail *', 'nav', 'nav *', 'aside', 'aside *',
      'ms-left-panel', 'ms-left-panel *', 'ms-right-side-panel', 'ms-right-side-panel *',
      'ms-run-settings', 'ms-run-settings *', 'mat-sidenav', 'mat-sidenav *', '.mat-drawer', '.mat-drawer *',
      '.mat-drawer-backdrop', '[class*="navbar" i]', '[class*="navbar" i] *',
      '[class*="drawer" i]:not(.mat-drawer-container):not(.mat-drawer-content)',
      '[class*="sidebar" i]', '[class*="sidebar" i] *', 'ms-prompt-input-wrapper', 'ms-prompt-box',
      '.cdk-overlay-container', '.cdk-overlay-container *', 'button', 'textarea', 'input', 'iframe', 'audio'
    ].join(', ');

    const seen = new Set();
    pts.forEach(([x, y]) => {
      const stack = document.elementsFromPoint(x, y);
      for (let i = 0; i < stack.length; i++) {
        const el = stack[i];
        if (!el || seen.has(el) || el === document.documentElement) continue;
        seen.add(el);
        if (el.matches && el.matches(skipSel)) continue;
        const cs = getComputedStyle(el);
        if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') {
          el.style.setProperty('background', 'transparent', 'important');
          el.style.setProperty('background-color', 'transparent', 'important');
        }
        if (cs.backgroundImage && cs.backgroundImage !== 'none') el.style.setProperty('background-image', 'none', 'important');
        if ((cs.backdropFilter && cs.backdropFilter !== 'none') || (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none')) {
          el.style.setProperty('backdrop-filter', 'none', 'important');
          el.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
        }
        if (cs.filter && cs.filter !== 'none') el.style.setProperty('filter', 'none', 'important');
      }
    });
  }

  function syncBgStageSize() {
    const w = window.innerWidth, h = window.innerHeight;
    const stage = document.getElementById('vr-bg-stage');
    const img = document.getElementById('vr-bg-img');
    if (stage) {
      stage.style.setProperty('width', `${w}px`, 'important');
      stage.style.setProperty('height', `${h}px`, 'important');
    }
    if (img) {
      const pad = 16;
      img.style.setProperty('top', `-${pad}px`, 'important');
      img.style.setProperty('left', `-${pad}px`, 'important');
      img.style.setProperty('width', `${w + pad * 2}px`, 'important');
      img.style.setProperty('height', `${h + pad * 2}px`, 'important');
      img.style.setProperty('max-width', `${w + pad * 2}px`, 'important');
      img.style.setProperty('max-height', `${h + pad * 2}px`, 'important');
    }
  }

  function nukeFrozenLake() {
    const list = document.querySelectorAll('ms-frozen-lake-overlay, .ms-frozen-lake-overlay');
    for (let i = 0; i < list.length; i++) list[i].remove();
  }

  function syncCustomPlaceholders() {
    const tas = document.querySelectorAll('ms-prompt-input-wrapper textarea, ms-prompt-box textarea');
    for (let i = 0; i < tas.length; i++) {
      const ta = tas[i];
      if (ta.closest('ms-chat-turn')) continue;
      const host = ta.parentElement;
      if (!host) continue;
      let ph = host.querySelector(':scope > .vr-custom-ph');
      if (!ph) {
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        ph = document.createElement('div');
        ph.className = 'vr-custom-ph';
        host.appendChild(ph);
      }
      const txt = cfg.placeholder || '';
      if (ph.textContent !== txt) ph.textContent = txt;
      const wantOp = ta.value && ta.value.length > 0 ? '0' : '0.92';
      if (ph.style.opacity !== wantOp) ph.style.opacity = wantOp;
      if (!ta.dataset.vrPhBound) {
        ta.dataset.vrPhBound = '1';
        const toggle = () => { ph.style.opacity = ta.value.length > 0 ? '0' : '0.92'; };
        ta.addEventListener('input', toggle);
        ta.addEventListener('change', toggle);
      }
    }
  }

  function enhancePromptBar() {
    syncCustomPlaceholders();
    const wrapper = document.querySelector('ms-prompt-input-wrapper, ms-prompt-box');
    if (wrapper && !wrapper.querySelector(':scope > .vr-prompt-filigree')) {
      const f = document.createElement('div');
      f.className = 'vr-prompt-filigree';
      f.innerHTML = `<svg viewBox="0 0 600 22" width="100%" height="20" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" stroke-width="1"><path d="M18 12 Q155 4 274 11 M326 11 Q445 4 582 12" stroke-opacity="0.58"/><path d="M120 9 L120 15 M210 8 L210 14 M390 8 L390 14 M480 9 L480 15" stroke-opacity="0.34"/><path d="M300 16.5 C295.5 12.8 292.5 10.6 292.5 8.1 C292.5 6.2 294 4.8 295.8 4.8 C297.2 4.8 298.8 5.6 300 7.1 C301.2 5.6 302.8 4.8 304.2 4.8 C306 4.8 307.5 6.2 307.5 8.1 C307.5 10.6 304.5 12.8 300 16.5 Z" fill="currentColor" stroke="none"/><path d="M22 7 L24 11 L28 12 L24 13 L22 17 L20 13 L16 12 L20 11 Z" fill="currentColor" stroke="none" opacity="0.78"/><path d="M578 7 L580 11 L584 12 L580 13 L578 17 L576 13 L572 12 L576 11 Z" fill="currentColor" stroke="none" opacity="0.78"/></svg>`;
      wrapper.prepend(f);
    }
  }

  /* =========================================================================
   * 8. TRÌNH PHÁT NHẠC NỀN (HỖ TRỢ ĐẦY ĐỦ ON.SOUNDCLOUD.COM, SPOTIFY, YT, MP3)
   * ========================================================================= */
  let currentLoadedMusicKey = '';
  let musicLoadSeq = 0;

  async function syncMusicPlayer() {
    const dock = document.getElementById('vr-music-dock');
    const stage = document.getElementById('vr-dock-stage');
    const titleEl = document.getElementById('vr-dock-title');
    const openEl = document.getElementById('vr-dock-open');
    const orb = document.getElementById('vr-music-orb');
    const expandBtn = document.getElementById('vr-dock-expand');
    if (!dock || !stage) return;

    if (orb) {
      orb.classList.toggle('vr-music-on', !!cfg.musicEnabled);
      orb.classList.toggle('vr-music-off', !cfg.musicEnabled);
      orb.title = cfg.musicEnabled
        ? `Velvet Audio: ${cfg.musicCurrentTitle} (Chạm để hiện/ẩn · Giữ kéo để dời)`
        : 'Nhạc nền đang TẮT (Chạm để bật)';
    }
    if (titleEl) titleEl.textContent = cfg.musicCurrentTitle || DEFAULT_TRACK.title;
    if (expandBtn) {
      expandBtn.textContent = cfg.musicDockExpanded ? '▾' : '▴';
      expandBtn.title = cfg.musicDockExpanded ? 'Thu nhỏ chiều cao khung phát' : 'Mở rộng xem danh sách Playlist';
    }

    if (!cfg.musicEnabled) {
      dock.classList.add('vr-dock-hidden');
      if (currentLoadedMusicKey !== '') {
        const oldAud = stage.querySelector('audio');
        if (oldAud) { try { oldAud.pause(); } catch {} }
        stage.innerHTML = '';
        currentLoadedMusicKey = '';
      }
      renderMusicLists();
      return;
    }

    dock.classList.toggle('vr-dock-hidden', !cfg.musicDockOpen);

    let parsed = parseMusicSource(cfg.musicCurrentUrl);
    if (!parsed) {
      stage.innerHTML = `<div class="vr-note" style="padding:8px;text-align:center;">Link nhạc chưa hợp lệ — hãy dán link SoundCloud, Spotify, YouTube hoặc MP3 trong tab Âm nhạc.</div>`;
      currentLoadedMusicKey = 'invalid';
      renderMusicLists();
      return;
    }

    // Tự giải mã on.soundcloud.com / soundcloud.com qua redirect + oEmbed để không bao giờ lỗi widget!
    if (parsed.kind === 'soundcloud' && parsed.needsResolve) {
      const seq = ++musicLoadSeq;
      const targetUrl = cfg.musicCurrentUrl;
      if (!stage.querySelector('iframe')) {
        stage.innerHTML = `<div class="vr-note" style="padding:14px 8px;text-align:center;">Đang kết nối SoundCloud… ♪</div>`;
      }
      const sc = await resolveSoundCloud(targetUrl);
      if (seq !== musicLoadSeq || !cfg.musicEnabled || cfg.musicCurrentUrl !== targetUrl) return;
      parsed = {
        kind: 'soundcloud',
        embedUrl: sc.embedUrl,
        openUrl: sc.openUrl || targetUrl,
        isList: !!sc.isList,
        badge: sc.badge || 'SoundCloud'
      };
      if (sc.isList && !cfg.musicDockExpanded) {
        cfg.musicDockExpanded = true;
        saveCfg();
      }
      if (sc.title && (!cfg.musicCurrentTitle || cfg.musicCurrentTitle === 'SoundCloud Track')) {
        cfg.musicCurrentTitle = sc.title;
        if (titleEl) titleEl.textContent = sc.title;
        saveCfg();
      }
    }

    if (openEl) {
      if (parsed.openUrl) { openEl.href = parsed.openUrl; openEl.style.display = 'inline-flex'; }
      else openEl.style.display = 'none';
    }

    const iframeHeight = parsed.kind === 'spotify'
      ? (cfg.musicDockExpanded ? 352 : 152)
      : (parsed.kind === 'youtube' ? (cfg.musicDockExpanded ? 240 : 185) : (cfg.musicDockExpanded ? 340 : 166));

    const nextKey = parsed.kind === 'audio'
      ? `audio|${cfg.musicCurrentUrl}|${parsed.src ? parsed.src.slice(0, 64) : ''}`
      : `${parsed.kind}|${parsed.embedUrl}`;

    if (currentLoadedMusicKey !== nextKey) {
      currentLoadedMusicKey = nextKey;
      stage.innerHTML = '';

      if (parsed.kind === 'audio') {
        if (!parsed.src) {
          stage.innerHTML = `<div class="vr-note" style="padding:8px;text-align:center;">Chưa có file audio trong bộ nhớ máy — hãy tải lại file MP3 nhé.</div>`;
        } else {
          const box = document.createElement('div');
          box.className = 'vr-audio-box';
          box.innerHTML = `
            <audio controls playsinline></audio>
            <div class="vr-audio-meta">
              <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input type="checkbox" id="vr-aud-loop" ${cfg.musicLoop ? 'checked' : ''} style="accent-color:var(--vr-accent);"> Lặp lại
              </label>
              <span style="display:inline-flex;align-items:center;gap:6px;">
                Vol <input type="range" id="vr-aud-vol" min="0" max="100" value="${cfg.musicVolume}" style="width:76px;accent-color:var(--vr-accent);">
              </span>
            </div>
          `;
          const aud = box.querySelector('audio');
          aud.src = parsed.src;
          aud.loop = !!cfg.musicLoop;
          aud.volume = Math.max(0, Math.min(1, cfg.musicVolume / 100));
          box.querySelector('#vr-aud-loop').addEventListener('change', (e) => {
            cfg.musicLoop = e.target.checked; aud.loop = cfg.musicLoop; saveCfg();
          });
          box.querySelector('#vr-aud-vol').addEventListener('input', (e) => {
            cfg.musicVolume = Number(e.target.value); aud.volume = Math.max(0, Math.min(1, cfg.musicVolume / 100)); saveCfg();
          });
          stage.appendChild(box);
        }
      } else {
        const iframe = document.createElement('iframe');
        iframe.src = parsed.embedUrl;
        iframe.height = String(iframeHeight);
        iframe.loading = 'eager';
        iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        stage.appendChild(iframe);
      }
    } else {
      const existingIframe = stage.querySelector('iframe');
      if (existingIframe && existingIframe.height !== String(iframeHeight)) {
        existingIframe.height = String(iframeHeight);
      }
    }

    renderMusicLists();
  }

  function renderMusicLists() {
    const listWrap = document.getElementById('vr-music-list');
    const quickWrap = document.getElementById('vr-dock-quick');

    if (listWrap) {
      if (!cfg.musicPlaylists.length) {
        listWrap.innerHTML = `<div class="vr-note">Chưa có bài hát / playlist nào được lưu.</div>`;
      } else {
        listWrap.innerHTML = cfg.musicPlaylists.map((item) => {
          const parsed = parseMusicSource(item.url);
          const badge = parsed ? parsed.badge : 'Link';
          const isCurrent = item.url === cfg.musicCurrentUrl && cfg.musicEnabled;
          return `
            <div class="vr-music-item${isCurrent ? ' vr-playing' : ''}" data-mid="${esc(item.id)}">
              <div class="vr-music-item-main">
                <div class="vr-music-item-title">${isCurrent ? '♪ ' : ''}${esc(item.title)}</div>
                <div class="vr-music-item-sub">${esc(badge)}</div>
              </div>
              <button type="button" class="vr-music-del" data-del="${esc(item.id)}" title="Xóa khỏi danh sách">✕</button>
            </div>
          `;
        }).join('');
      }
    }

    if (quickWrap) {
      if (cfg.musicPlaylists.length <= 1) {
        quickWrap.innerHTML = '';
      } else {
        quickWrap.innerHTML = cfg.musicPlaylists.map((item) => {
          const active = item.url === cfg.musicCurrentUrl ? ' vr-active' : '';
          return `<button type="button" class="vr-qpill${active}" data-mid="${esc(item.id)}" title="${esc(item.title)}">♪ ${esc(item.title)}</button>`;
        }).join('');
      }
    }
  }

  async function playMusicItem(url, title, saveToList = false) {
    const parsed = parseMusicSource(url);
    if (!parsed) {
      toast('Link nhạc chưa đúng — hãy dán link SoundCloud, Spotify, YouTube hoặc MP3');
      return;
    }
    let isList = !!parsed.isList;
    if (parsed.kind === 'soundcloud') {
      toast('Đang giải mã link SoundCloud…');
      const sc = await resolveSoundCloud(url);
      isList = !!sc.isList;
      if (!title && sc.title) title = sc.title;
    }
    const finalTitle = await resolveMusicTitle(url, title);
    cfg.musicCurrentUrl = url;
    cfg.musicCurrentTitle = finalTitle;
    cfg.musicEnabled = true;
    cfg.musicDockOpen = true;
    cfg.musicDockExpanded = isList;

    if (saveToList) {
      const exists = cfg.musicPlaylists.find((x) => x.url === url);
      if (exists) exists.title = finalTitle;
      else cfg.musicPlaylists.unshift({ id: 'pl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), title: finalTitle, url });
    }

    saveCfg();
    syncMusicPlayer();
    syncControls();
    toast(`Đã nạp: ${finalTitle} ♪`);
  }

  /* =========================================================================
   * 9. ÁP DỤNG THEME (KHÔNG LÀM GIÁN ĐOẠN NHẠC ĐANG PHÁT!)
   * ========================================================================= */
  let currentBgUrl = '';

  function getThemeImage(themeId) { return themeImages[themeId] || githubThemeUrls[themeId] || ''; }

  function getTargetCoverUrl(themeId) {
    if (cfg.useCustomCover) {
      if (media.coverData) return media.coverData;
      if (cfg.coverUrl.trim()) return cfg.coverUrl.trim();
    }
    return getThemeImage(themeId);
  }

  function setStatus(txt) {
    const el = document.getElementById('vr-img-status');
    if (el) el.textContent = txt;
  }

  function applyTheme() {
    const themeId = THEMES[cfg.theme] ? cfg.theme : 'red-light-district';
    const t = THEMES[themeId];
    const r = document.documentElement;
    const cardAlpha = Math.max(0.35, Math.min(0.95, cfg.cardOpacity / 100));
    const tint = Math.max(0, Math.min(0.75, cfg.bgTint / 100));
    const edgeAlpha = tint === 0 ? 0 : Math.min(0.84, tint + (t.mode === 'dark' ? 0.22 : 0.12));

    r.style.setProperty('--vr-base', t.baseColor);
    r.style.setProperty('--vr-base-grad', t.baseGrad);
    r.style.setProperty('--vr-wash', tint === 0 ? 'none' : `radial-gradient(ellipse at center, rgba(${t.tintRgb}, ${tint.toFixed(2)}) 40%, rgba(${t.tintRgb}, ${edgeAlpha.toFixed(2)}) 100%)`);
    r.style.setProperty('--vr-card', `rgba(${t.cardRgb}, ${cardAlpha.toFixed(2)})`);
    r.style.setProperty('--vr-card-user', `rgba(${t.cardUserRgb}, ${Math.min(0.95, cardAlpha + 0.05).toFixed(2)})`);
    r.style.setProperty('--vr-top-grad', t.topGrad);
    r.style.setProperty('--vr-bot-grad', t.botGrad);
    r.style.setProperty('--vr-sidebar-bg', t.sidebarBg);
    r.style.setProperty('--vr-menu-bg', t.menuBg);
    r.style.setProperty('--vr-ribbon', t.ribbonBg);
    r.style.setProperty('--vr-text', t.text);
    r.style.setProperty('--vr-muted', t.textMuted);
    r.style.setProperty('--vr-accent', t.accent);
    r.style.setProperty('--vr-accent-soft', t.accentSoft);
    r.style.setProperty('--vr-glow', t.glow);
    r.style.setProperty('--vr-border', t.border);
    r.style.setProperty('--vr-border-soft', t.borderSoft);
    r.style.setProperty('--vr-btn-bg', t.btnBg);
    r.style.setProperty('--vr-btn-hover', t.btnHover);
    r.style.setProperty('--vr-btn-hover-text', t.btnHoverText);
    r.style.setProperty('--vr-warn-bg', t.warnBg);
    r.style.setProperty('--vr-warn-border', t.warnBorder);
    r.style.setProperty('--vr-warn-text', t.warnText);
    r.style.setProperty('--vr-cover-text', t.coverText);
    r.style.setProperty('--vr-cover-scrim', t.coverScrim);

    const chatFont = cfg.customChatFont.trim() || cfg.chatFont;
    loadFont(chatFont);
    r.style.setProperty('--vr-chat-font', `'${chatFont}', Georgia, serif`);
    r.style.setProperty('--vr-chat-size', `${cfg.fontSize}px`);
    r.style.setProperty('--vr-chat-lh', `${cfg.lineHeight}`);
    r.style.setProperty('--vr-chat-width', `${cfg.chatWidth}px`);

    document.body.classList.toggle('vr-light-mode', t.mode === 'light');
    document.body.classList.toggle('vr-hide-turn-stats', !cfg.showTurnStats);
    document.body.classList.toggle('vr-hide-thinking', !!cfg.hideThinking);

    const fs = document.getElementById('vr-float-stats');
    if (fs) fs.classList.toggle('vr-show', !!cfg.showFloatStats);

    const coverSrc = getTargetCoverUrl(themeId);
    const coverImg = document.getElementById('vr-cover-img');
    if (coverImg && coverImg.dataset.targetUrl !== coverSrc) {
      coverImg.dataset.targetUrl = coverSrc;
      loadIntoImg(coverImg, coverSrc);
    }

    let bgSrc = getThemeImage(themeId);
    if (cfg.useCustomBg && (media.bgData || cfg.bgUrl.trim())) bgSrc = media.bgData || cfg.bgUrl.trim();

    const bgImg = document.getElementById('vr-bg-img');
    if (bgImg) {
      bgImg.style.filter = cfg.bgBlur > 0 ? `blur(${cfg.bgBlur}px)` : 'none';
      if (bgSrc !== currentBgUrl) {
        currentBgUrl = bgSrc;
        loadIntoImg(bgImg, bgSrc);
      }
    }

    syncBgStageSize();
    tagSidebarsAndHistory();
    snipeBackgroundBlockers();
    nukeFrozenLake();
    enhancePromptBar();
    updateRunButtons();
    refreshCounters(true);
  }

  function refreshAllThumbnails() {
    THEME_ORDER.forEach((id) => {
      const img = document.querySelector(`.vr-theme-card[data-theme="${id}"] .vr-theme-thumb img`);
      const pickBtn = document.querySelector(`.vr-theme-card[data-theme="${id}"] .vr-theme-pick`);
      if (img) {
        const src = getThemeImage(id);
        if (img.dataset.targetUrl !== src) { img.dataset.targetUrl = src; loadIntoImg(img, src); }
      }
      if (pickBtn) pickBtn.textContent = (themeImages[id] || githubThemeUrls[id]) ? 'Đổi ảnh' : '+ Ảnh';
    });
  }

  function renderGithubBgChips() {
    const wrap = document.getElementById('vr-gh-chips');
    if (!wrap) return;
    if (!githubGallery.length) {
      wrap.innerHTML = `<span style="font-size:12.5px; color:var(--vr-muted); font-style:italic;">Chưa có ảnh từ GitHub — hãy bấm "Đồng bộ" ở tab Chủ đề.</span>`;
      return;
    }
    wrap.innerHTML = githubGallery.map((it, idx) => {
      const isBright = idx === detectedLightIdx;
      const rawName = it.name.replace(/\.[^.]+$/, '');
      const label = isBright ? `${rawName} ☀` : rawName;
      const selected = cfg.useCustomBg && cfg.bgUrl === it.url ? ' vr-selected' : '';
      return `<button class="vr-chip${selected}" data-url="${esc(it.url)}">${String(idx + 1).padStart(2, '0')} · ${esc(label)}</button>`;
    }).join('');
  }

  /* =========================================================================
   * 10. BỘ ĐẾM LƯỢT / WORDS / TOKENS & ẨN SẠCH THINKING
   * ========================================================================= */
  const turnCache = new WeakMap();
  const knownKindById = new Map();
  const seenStatsById = new Map();
  let lastPath = location.pathname;
  let sawSeparateThought = false;

  function detectAndMarkThought(turn) {
    let found = false;
    const direct = turn.querySelectorAll('ms-thought-chunk, .thought-container, .thoughts-container, .thought-panel');
    for (let i = 0; i < direct.length; i++) { direct[i].setAttribute('data-vr-is-thought', '1'); found = true; }
    const panels = turn.querySelectorAll('mat-expansion-panel, details');
    for (let i = 0; i < panels.length; i++) {
      const p = panels[i];
      const hdr = p.querySelector('mat-expansion-panel-header, .mat-expansion-panel-header, summary, button') || p;
      const clean = (hdr.textContent || '').replace(/\b(auto_awesome|spark|sparkles|expand_more|expand_less|keyboard_arrow_down|keyboard_arrow_up|chevron_right|chevron_down)\b/gi, '').replace(/\s+/g, ' ').trim();
      if (/^(thought|thoughts|thinking|thinking process|suy nghĩ)(\s*\(?[\d.,]+\s*s\)?)?$/i.test(clean)) { p.setAttribute('data-vr-is-thought', '1'); found = true; }
    }
    if (!found) {
      const btns = turn.querySelectorAll('button, [role="button"]');
      for (let i = 0; i < btns.length; i++) {
        const clean = (btns[i].textContent || '').replace(/\b(auto_awesome|spark|sparkles|expand_more|expand_less|keyboard_arrow_down|keyboard_arrow_up|chevron_right|chevron_down)\b/gi, '').replace(/\s+/g, ' ').trim();
        if (/^(thought|thoughts|thinking|thinking process|suy nghĩ)(\s*\(?[\d.,]+\s*s\)?)?$/i.test(clean)) {
          const box = btns[i].closest('mat-expansion-panel, ms-prompt-chunk') || btns[i];
          box.setAttribute('data-vr-is-thought', '1'); found = true;
        }
      }
    }
    return found;
  }

  function detectRawRole(turn) {
    const r = (turn.getAttribute('data-turn-role') || '').toLowerCase();
    if (r === 'user') return 'user';
    if (r === 'model' || r === 'assistant') return 'model';
    if (turn.classList.contains('user') || turn.querySelector('[data-turn-role="User"], .chat-turn-container.user, .user-prompt-container')) return 'user';
    if (turn.classList.contains('model') || turn.querySelector('[data-turn-role="Model"], .chat-turn-container.model, .model-prompt-container')) return 'model';
    return 'virtual';
  }

  function extractProseText(turn, rawRole) {
    const thoughtSel = '[data-vr-is-thought="1"], ms-thought-chunk, .thought-container, .thoughts-container, .thought-panel';
    const chunks = turn.querySelectorAll('ms-text-chunk, ms-cmark-node, ms-code-chunk');
    const parts = [];
    for (let i = 0; i < chunks.length; i++) {
      const c = chunks[i];
      if (c.closest(thoughtSel)) continue;
      if (c.tagName === 'MS-CMARK-NODE' && c.closest('ms-text-chunk')) continue;
      const t = (c.textContent || '').trim();
      if (t) parts.push(t);
    }
    if (parts.length > 0) return parts.join(' ').trim();
    if (rawRole === 'user') {
      const uc = turn.querySelector('.user-prompt-container .turn-content, .user-prompt-container');
      if (uc) return (uc.textContent || '').trim();
    }
    return '';
  }

  function estimateCounts(text) {
    if (!text) return { words: 0, tokens: 0 };
    const words = text.split(/\s+/).filter(Boolean).length;
    const vn = (text.match(/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/gi) || []).length;
    const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
    const tokens = Math.max(words, Math.round(words * 1.24 + vn * 0.24 + cjk * 1.1));
    return { words, tokens };
  }

  function readPageNativeTokens() {
    const el = document.querySelector('ms-token-count, .token-count');
    if (!el) return '';
    const m = (el.textContent || '').trim().match(/([\d.,]+)\s*(?:\/\s*[\d.,]+)?\s*tokens?/i);
    return (m && m[1]) ? m[1] : '';
  }

  function refreshCounters(force = false) {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      knownKindById.clear(); seenStatsById.clear(); sawSeparateThought = false;
      setTimeout(() => { tagSidebarsAndHistory(); snipeBackgroundBlockers(); }, 450);
      setTimeout(() => { snipeBackgroundBlockers(); }, 1300);
    }

    const allTurns = Array.from(document.querySelectorAll('ms-chat-turn'));
    const navBtns = Array.from(document.querySelectorAll('ms-prompt-scrollbar button, ms-items-scrollbar button'));
    const lastIdx = allTurns.length - 1;

    const meta = allTurns.map((turn, idx) => {
      const tid = turn.id || turn.getAttribute('data-turn-id') || `idx_${idx}`;
      const cached = turnCache.get(turn);
      if (!force && cached && idx < lastIdx - 1) {
        if (cached.kind === 'thought' && turn.hasAttribute('data-vr-thought-only')) {
          return { turn, idx, tid, rawLen: cached.rawLen, rawRole: cached.rawRole, hasThought: true, prose: '', kind: 'thought', skipRender: true };
        }
        if (cached.bar && cached.bar.isConnected && cached.bar.firstElementChild) {
          return { turn, idx, tid, rawLen: cached.rawLen, rawRole: cached.rawRole, hasThought: cached.hasThought, prose: cached.prose, kind: cached.kind, skipRender: true };
        }
      }
      const rawLen = (turn.textContent || '').length;
      if (!force && cached && cached.rawLen === rawLen && cached.kind) {
        return { turn, idx, tid, rawLen, rawRole: cached.rawRole, hasThought: cached.hasThought, prose: cached.prose, kind: cached.kind, skipRender: false };
      }
      const rawRole = detectRawRole(turn);
      const hasThought = rawRole !== 'user' ? detectAndMarkThought(turn) : false;
      const prose = extractProseText(turn, rawRole);
      let kind = '';
      if (rawRole === 'user') kind = 'user';
      else if (hasThought && prose.length === 0) { kind = 'thought'; sawSeparateThought = true; }
      else if (prose.length > 0) kind = 'reply';
      else if (knownKindById.has(tid)) kind = knownKindById.get(tid);
      if (kind) knownKindById.set(tid, kind);
      return { turn, idx, tid, rawLen, rawRole, hasThought, prose, kind, skipRender: false };
    });

    let virtualUnclassified = 0;
    for (let i = 0; i < meta.length; i++) {
      const m = meta[i];
      if (m.kind) continue;
      if (m.rawRole === 'model') {
        const next = meta[i + 1];
        m.kind = (next && (next.rawRole === 'model' || next.kind === 'reply')) ? 'thought' : 'reply';
      } else {
        const stride = sawSeparateThought ? 3 : 2;
        const pos = virtualUnclassified % stride;
        m.kind = pos === 0 ? 'user' : (stride === 3 && pos === 1 ? 'thought' : 'reply');
        virtualUnclassified++;
      }
    }

    let totalReplies = 0;
    for (let i = 0; i < meta.length; i++) {
      const m = meta[i];
      const { turn, kind, prose, tid } = m;
      if (kind === 'thought') {
        if (!m.skipRender) {
          turnCache.set(turn, { rawLen: m.rawLen, rawRole: m.rawRole, hasThought: true, prose: '', kind: 'thought', bar: null });
          if (turn.getAttribute('data-vr-role') !== 'model') turn.setAttribute('data-vr-role', 'model');
          if (!turn.hasAttribute('data-vr-thought-only')) turn.setAttribute('data-vr-thought-only', '1');
          turn.querySelectorAll('.vr-turn-bar').forEach((b) => b.remove());
        }
        continue;
      }
      if (kind === 'reply') totalReplies++;
      const cached = turnCache.get(turn);
      const key = `${kind}|${totalReplies}|${prose.length}|${cfg.userLabel}|${cfg.aiPrefix}`;
      if (m.skipRender && cached && cached.key === key) continue;

      const wantRole = kind === 'user' ? 'user' : 'model';
      if (turn.getAttribute('data-vr-role') !== wantRole) turn.setAttribute('data-vr-role', wantRole);
      if (turn.hasAttribute('data-vr-thought-only')) turn.removeAttribute('data-vr-thought-only');
      if (prose.length === 0) {
        if (turn.querySelector('.vr-turn-bar')) turn.querySelectorAll('.vr-turn-bar').forEach((b) => b.remove());
        continue;
      }

      const box = turn.querySelector('.chat-turn-container') || turn.firstElementChild || turn;
      let bar = (cached && cached.bar && cached.bar.isConnected) ? cached.bar : null;
      if (!bar) {
        const bars = turn.querySelectorAll('.vr-turn-bar');
        bar = bars[0] || null;
        for (let b = 1; b < bars.length; b++) bars[b].remove();
        if (!bar) { bar = document.createElement('div'); bar.className = 'vr-turn-bar'; box.prepend(bar); }
        else if (bar.parentElement !== box) box.prepend(bar);
      }

      let st;
      if (!force && cached && cached.key === key && bar.firstElementChild) st = cached.st;
      else {
        st = estimateCounts(prose);
        turnCache.set(turn, { key, st, bar, rawLen: m.rawLen, rawRole: m.rawRole, hasThought: m.hasThought, prose, kind });
        bar.innerHTML = kind === 'reply'
          ? `<span class="vr-meta-left">♥ ~${st.tokens.toLocaleString('en-US')} tok · ${st.words.toLocaleString('en-US')} words</span><span class="vr-meta-right">✦ ${esc(cfg.aiPrefix || 'Đêm')} ${totalReplies}</span>`
          : `<span class="vr-user-tag">♥ ${esc(cfg.userLabel || 'LỜI THÌ THẦM')}</span><span class="vr-meta-left">${st.words.toLocaleString('en-US')} words · ~${st.tokens.toLocaleString('en-US')} tok</span>`;
      }
      seenStatsById.set(tid, { words: st.words, tokens: st.tokens });
    }

    if (navBtns.length > allTurns.length) totalReplies = Math.max(totalReplies, Math.floor(navBtns.length / (sawSeparateThought ? 3 : 2)));
    let seenWords = 0, seenTokens = 0;
    seenStatsById.forEach((v) => { seenWords += v.words; seenTokens += v.tokens; });

    const nativeTokStr = readPageNativeTokens();
    const nativeTokNum = nativeTokStr ? parseInt(nativeTokStr.replace(/[.,\s]/g, ''), 10) : 0;
    const tokDisplay = nativeTokStr || `~${seenTokens.toLocaleString('en-US')}`;
    let wordsDisplay = seenWords.toLocaleString('en-US');
    if (nativeTokNum > 0 && seenTokens > 0 && nativeTokNum > seenTokens * 1.45) {
      wordsDisplay = `~${Math.round(nativeTokNum * 0.72).toLocaleString('en-US')}`;
    }

    const coverStat = document.getElementById('vr-cover-stat');
    if (coverStat) coverStat.textContent = `${totalReplies} phản hồi · ${wordsDisplay} từ`;
    const floatStats = document.getElementById('vr-float-stats');
    if (floatStats) floatStats.innerHTML = `<span>Phản hồi AI: <b>${totalReplies}</b></span><span>·</span><span>Words: <b>${wordsDisplay}</b></span><span>·</span><span>Tok: <b>${tokDisplay}</b></span>`;
    const sAi = document.getElementById('vr-s-ai'), sW = document.getElementById('vr-s-words'), sT = document.getElementById('vr-s-tok');
    if (sAi) sAi.textContent = totalReplies.toLocaleString('en-US');
    if (sW) sW.textContent = wordsDisplay;
    if (sT) sT.textContent = tokDisplay;
  }

  /* =========================================================================
   * 11. NÚT RUN + CHỐNG BẤM NHẦM & KÉO THẢ
   * ========================================================================= */
  function isGeneratingBtn(btn) {
    const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
    const txt = (btn.textContent || '').toLowerCase();
    if (/\b(stop|cancel|abort|dừng|hủy)\b/.test(aria) || /\b(stop|cancel|dừng)\b/.test(txt)) return true;
    if (btn.classList.contains('stoppable') || btn.classList.contains('running') || btn.closest('ms-run-button.stoppable, ms-run-button.running')) return true;
    if (btn.querySelector('mat-progress-spinner, mat-spinner, .spin, .stop-icon')) return true;
    const ics = btn.querySelectorAll('.material-symbols-outlined, .material-icons, mat-icon');
    for (let i = 0; i < ics.length; i++) {
      const t = (ics[i].textContent || '').trim().toLowerCase();
      if (t === 'stop' || t === 'stop_circle' || t === 'cancel') return true;
    }
    return false;
  }

  function updateRunButtons() {
    syncCustomPlaceholders();
    const btns = document.querySelectorAll('ms-run-button button, run-button button, button.run-button, ms-prompt-input-wrapper button[type="submit"]');
    for (let i = 0; i < btns.length; i++) {
      const btn = btns[i];
      if (btn.closest('ms-chat-turn')) continue;
      btn.classList.add('vr-run-btn');
      const running = isGeneratingBtn(btn);
      const nextState = running ? 'running' : 'idle';
      if (btn.getAttribute('data-vr-state') !== nextState) btn.setAttribute('data-vr-state', nextState);
      if (running) {
        if (btn.getAttribute('data-vr-armed') !== '1') {
          const lbl = cfg.btnRunning || 'Neon lights flickering…';
          if (btn.getAttribute('data-vr-label') !== lbl) btn.setAttribute('data-vr-label', lbl);
        }
      } else {
        btn.removeAttribute('data-vr-armed');
        const lbl = cfg.btnIdle || 'Seduce';
        if (btn.getAttribute('data-vr-label') !== lbl) btn.setAttribute('data-vr-label', lbl);
      }
    }
  }

  let armTimer = null;
  function initAntiMisclick() {
    document.addEventListener('click', (e) => {
      if (!cfg.antiMisclick) return;
      const btn = e.target.closest && e.target.closest('button.vr-run-btn');
      if (!btn || btn.getAttribute('data-vr-state') !== 'running') return;
      if (btn.getAttribute('data-vr-armed') === '1') { btn.removeAttribute('data-vr-armed'); clearTimeout(armTimer); return; }
      e.preventDefault(); e.stopImmediatePropagation();
      btn.setAttribute('data-vr-armed', '1');
      btn.setAttribute('data-vr-label', 'chạm nữa để dừng');
      toast('AI đang viết — chạm thêm lần nữa trong 2.5s để dừng');
      clearTimeout(armTimer);
      armTimer = setTimeout(() => {
        btn.removeAttribute('data-vr-armed');
        if (btn.getAttribute('data-vr-state') === 'running') btn.setAttribute('data-vr-label', cfg.btnRunning || 'Neon lights flickering…');
      }, 2500);
    }, true);
  }

  function makeDraggable(handle, target, onDrop, onTap) {
    let sx = 0, sy = 0, ol = 0, ot = 0, down = false, moved = false;
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (handle !== target && e.target.closest('button, a, input, select')) return;
      const r = target.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ol = r.left; ot = r.top; down = true; moved = false;
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) > 6) { moved = true; handle.classList.add('vr-dragging'); }
      if (!moved) return;
      const r = target.getBoundingClientRect();
      const nx = Math.max(8, Math.min(window.innerWidth - Math.min(r.width, window.innerWidth - 16) - 8, ol + dx));
      const ny = Math.max(8, Math.min(window.innerHeight - 54, ot + dy));
      target.style.left = `${Math.round(nx)}px`; target.style.top = `${Math.round(ny)}px`;
      target.style.right = 'auto'; target.style.bottom = 'auto';
    });
    const end = (e) => {
      if (!down) return;
      down = false; handle.classList.remove('vr-dragging');
      try { handle.releasePointerCapture(e.pointerId); } catch {}
      if (moved) { const r = target.getBoundingClientRect(); if (onDrop) onDrop({ x: Math.round(r.left), y: Math.round(r.top) }); }
      else if (onTap) onTap();
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  function clampBox(el, saved, fallback) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    const pos = saved && typeof saved.x === 'number' ? saved : fallback(vw, vh, r);
    el.style.left = `${Math.max(8, Math.min(Math.max(8, vw - (r.width || 40) - 8), pos.x))}px`;
    el.style.top = `${Math.max(8, Math.min(Math.max(8, vh - 56), pos.y))}px`;
  }

  /* =========================================================================
   * 12. GIAO DIỆN MENU & KHUNG PHÁT NHẠC
   * ========================================================================= */
  function buildUI() {
    if (!document.getElementById('vr-bg-stage')) {
      const stage = document.createElement('div');
      stage.id = 'vr-bg-stage';
      stage.innerHTML = `<img id="vr-bg-img" decoding="async" referrerpolicy="no-referrer" alt=""><div id="vr-bg-wash"></div>`;
      document.body.prepend(stage);
    }
    if (!document.getElementById('vr-float-stats')) {
      const fs = document.createElement('div'); fs.id = 'vr-float-stats'; document.body.appendChild(fs);
    }

    let orb = document.getElementById('vr-orb');
    if (!orb) {
      orb = document.createElement('div'); orb.id = 'vr-orb';
      orb.title = 'Velvet After Hours (Chạm mở Menu · Giữ kéo để dời)'; orb.textContent = '♥';
      document.body.appendChild(orb);
    }
    let musicOrb = document.getElementById('vr-music-orb');
    if (!musicOrb) {
      musicOrb = document.createElement('div'); musicOrb.id = 'vr-music-orb';
      musicOrb.title = 'Velvet Lounge Audio (Chạm ẩn/hiện máy nhạc · Giữ kéo để dời)'; musicOrb.textContent = '♪';
      document.body.appendChild(musicOrb);
    }
    let musicDock = document.getElementById('vr-music-dock');
    if (!musicDock) {
      musicDock = document.createElement('div'); musicDock.id = 'vr-music-dock';
      musicDock.innerHTML = `
        <div class="vr-dock-head" id="vr-dock-drag" title="Giữ kéo để dời khung phát nhạc">
          <div class="vr-dock-label"><span class="vr-dock-dot"></span><span id="vr-dock-title">${esc(DEFAULT_TRACK.title)}</span></div>
          <div class="vr-dock-actions">
            <button type="button" id="vr-dock-expand" title="Mở rộng / thu gọn Playlist">▴</button>
            <a id="vr-dock-open" href="${esc(DEFAULT_TRACK.url)}" target="_blank" rel="noopener noreferrer" title="Mở nguồn gốc">↗</a>
            <button type="button" id="vr-dock-min" title="Ẩn khung (nhạc vẫn chạy nền)">—</button>
            <button type="button" id="vr-dock-power" title="Tắt hẳn nhạc nền">⏻</button>
          </div>
        </div>
        <div id="vr-dock-stage"></div>
        <div class="vr-dock-quick" id="vr-dock-quick"></div>
      `;
      document.body.appendChild(musicDock);
    }

    let menu = document.getElementById('vr-menu');
    if (!menu) {
      menu = document.createElement('div'); menu.id = 'vr-menu';
      menu.innerHTML = `
        <div id="vr-cover" title="Giữ ảnh bìa để kéo di chuyển Menu">
          <img id="vr-cover-img" referrerpolicy="no-referrer" alt="">
          <div class="vr-cover-tools">
            <button id="vr-btn-center" title="Đưa menu về giữa">⌖</button>
            <button id="vr-btn-close" title="Đóng menu">✕</button>
          </div>
          <div class="vr-cover-caption">
            <div id="vr-cover-title">${FIXED_MENU_TITLE}</div>
            <div id="vr-cover-stat"></div>
          </div>
        </div>
        <div class="vr-ribbon">
          <button class="vr-tab vr-active" data-tab="themes">Chủ đề</button>
          <button class="vr-tab" data-tab="bg">Ảnh nền</button>
          <button class="vr-tab" data-tab="music">Âm nhạc</button>
          <button class="vr-tab" data-tab="type">Chữ & Nút</button>
          <button class="vr-tab" data-tab="stats">Hiển thị</button>
        </div>
        <div class="vr-body">
          <div class="vr-pane vr-active" data-pane="themes">
            <div class="vr-sec">
              <div class="vr-sec-title">Kho ảnh GitHub <small>9 ảnh · 8 Dark + 1 Light</small></div>
              <div class="vr-row" style="margin-bottom:7px; flex-wrap:nowrap;">
                <input class="vr-input" id="vr-in-gh-repo" placeholder="owner/repo hoặc link raw.githubusercontent">
                <button class="vr-btn" id="vr-act-gh-sync">Đồng bộ</button>
              </div>
              <div class="vr-row" style="margin-bottom:9px;">
                <button class="vr-btn" id="vr-act-batch-up" style="flex:1;">Hoặc chọn nhiều ảnh từ máy (01→09)</button>
              </div>
              <input type="file" id="vr-file-batch" accept="image/*" multiple style="display:none">
              <input type="file" id="vr-file-single-theme" accept="image/*" style="display:none">
              <div class="vr-theme-grid" id="vr-theme-grid"></div>
              <div id="vr-img-status"></div>
            </div>
            <div class="vr-sec">
              <div class="vr-sec-title">Ảnh bìa Cover riêng (nếu muốn khác nền)</div>
              <input class="vr-input" id="vr-in-cover-url" placeholder="Dán link ảnh bìa riêng (https://…)" style="margin-bottom:6px;">
              <div class="vr-row">
                <button class="vr-btn" id="vr-act-cover-url">Dùng link</button>
                <button class="vr-btn" id="vr-act-cover-up">Tải từ máy</button>
                <button class="vr-btn" id="vr-act-cover-reset">Theo chủ đề</button>
                <input type="file" id="vr-file-cover" accept="image/*" style="display:none">
              </div>
            </div>
          </div>

          <div class="vr-pane" data-pane="bg">
            <div class="vr-sec">
              <div class="vr-sec-title">Chọn nhanh ảnh từ repo background-romance</div>
              <div class="vr-chips" id="vr-gh-chips"></div>
            </div>
            <div class="vr-sec">
              <div class="vr-sec-title">Hoặc dán link / tải ảnh nền lẻ</div>
              <input class="vr-input" id="vr-in-bg-url" placeholder="Dán link ảnh nền (https://…)" style="margin-bottom:6px;">
              <div class="vr-row">
                <button class="vr-btn" id="vr-act-bg-url">Áp dụng</button>
                <button class="vr-btn" id="vr-act-bg-up">Tải từ máy</button>
                <button class="vr-btn" id="vr-act-bg-clear">Theo chủ đề</button>
                <input type="file" id="vr-file-bg" accept="image/*" style="display:none">
              </div>
            </div>
            <div class="vr-sec">
              <div class="vr-sec-title">Lớp phủ dịu nền <small id="vr-v-tint"></small></div>
              <input type="range" class="vr-range" id="vr-r-tint" min="0" max="75" step="2">
              <div class="vr-sec-title" style="margin-top:8px;">Độ mờ ảnh nền <small id="vr-v-blur"></small></div>
              <input type="range" class="vr-range" id="vr-r-blur" min="0" max="12" step="1">
              <div class="vr-sec-title" style="margin-top:8px;">Độ đục khung tin nhắn <small id="vr-v-card"></small></div>
              <input type="range" class="vr-range" id="vr-r-card" min="35" max="95" step="2">
              <div class="vr-sec-title" style="margin-top:8px;">Bề rộng khung đọc <small id="vr-v-width"></small></div>
              <input type="range" class="vr-range" id="vr-r-width" min="640" max="1200" step="20">
            </div>
          </div>

          <div class="vr-pane" data-pane="music">
            <div class="vr-sec">
              <div class="vr-sec-title">Velvet Lounge Audio <small>SoundCloud · Spotify · MP3</small></div>
              <label class="vr-check-row">
                <div>Bật trình phát nhạc nền<small>Tắt để ngắt hoàn toàn âm thanh & giải phóng bộ nhớ</small></div>
                <input type="checkbox" id="vr-chk-music">
              </label>
              <div class="vr-row" style="margin-top:6px;">
                <button class="vr-btn" id="vr-act-dock-toggle">Hiện / Ẩn khung phát</button>
                <button class="vr-btn" id="vr-act-dock-expand">Mở rộng Playlist</button>
                <button class="vr-btn" id="vr-act-music-default">Bài mặc định</button>
              </div>
              <div class="vr-note">Mẹo: Bấm <b>—</b> hoặc chạm <b>♪</b> để thu gọn khung — nhạc vẫn chạy nền không bị ngắt. Hỗ trợ cả link rút gọn <b>on.soundcloud.com</b>.</div>
            </div>
            <div class="vr-sec">
              <div class="vr-sec-title">Chèn bài hát hoặc Playlist của bạn</div>
              <input class="vr-input" id="vr-in-music-url" placeholder="Dán link SoundCloud, Spotify (Track/Playlist), YouTube, MP3…" style="margin-bottom:6px;">
              <input class="vr-input" id="vr-in-music-title" placeholder="Tên gợi nhớ (để trống tự lấy tên gốc)" style="margin-bottom:7px;">
              <div class="vr-row">
                <button class="vr-btn" id="vr-act-music-play">Phát ngay</button>
                <button class="vr-btn" id="vr-act-music-save">+ Lưu Playlist</button>
                <button class="vr-btn" id="vr-act-music-file">Tải MP3 máy</button>
                <input type="file" id="vr-file-audio" accept="audio/*" style="display:none">
              </div>
            </div>
            <div class="vr-sec">
              <div class="vr-sec-title">Danh sách đã lưu <small>chạm để đổi nhạc</small></div>
              <div class="vr-music-list" id="vr-music-list"></div>
            </div>
          </div>

          <div class="vr-pane" data-pane="type">
            <div class="vr-sec">
              <div class="vr-sec-title">Font chữ khung chat <small>chuẩn tiếng Việt</small></div>
              <select class="vr-select" id="vr-sel-font" style="margin-bottom:7px;"></select>
              <div class="vr-row" style="flex-wrap:nowrap;">
                <input class="vr-input" id="vr-in-cfont" placeholder="Hoặc nhập tên Google Font bất kỳ…">
                <button class="vr-btn" id="vr-act-cfont">Nạp</button>
              </div>
              <div class="vr-sec-title" style="margin-top:9px;">Cỡ chữ <small id="vr-v-size"></small></div>
              <input type="range" class="vr-range" id="vr-r-size" min="11" max="22" step="0.5">
              <div class="vr-sec-title" style="margin-top:8px;">Giãn dòng <small id="vr-v-lh"></small></div>
              <input type="range" class="vr-range" id="vr-r-lh" min="1.45" max="2.05" step="0.05">
            </div>
            <div class="vr-sec">
              <div class="vr-sec-title">Tùy biến nút Run & dòng gợi ý</div>
              <div style="font-size:12.5px; color:var(--vr-muted); font-style:italic; margin-bottom:4px;">Chữ khi sẵn sàng gửi:</div>
              <input class="vr-input" id="vr-in-idle" style="margin-bottom:6px;">
              <div class="vr-chips" id="vr-idle-chips" style="margin-bottom:9px;"></div>
              <div style="font-size:12.5px; color:var(--vr-muted); font-style:italic; margin-bottom:4px;">Chữ khi AI đang gen câu trả lời:</div>
              <input class="vr-input" id="vr-in-run" style="margin-bottom:6px;">
              <div class="vr-chips" id="vr-run-chips" style="margin-bottom:9px;"></div>
              <div style="font-size:12.5px; color:var(--vr-muted); font-style:italic; margin-bottom:4px;">Chữ gợi ý trong ô nhập prompt:</div>
              <input class="vr-input" id="vr-in-ph" style="margin-bottom:6px;">
              <div class="vr-chips" id="vr-ph-chips" style="margin-bottom:9px;"></div>
              <label class="vr-check-row">
                <div>Chống bấm nhầm khi đang gen<small>Chạm lần 1 cảnh báo, chạm lần 2 mới dừng</small></div>
                <input type="checkbox" id="vr-chk-misclick">
              </label>
            </div>
          </div>

          <div class="vr-pane" data-pane="stats">
            <div class="vr-sec">
              <div class="vr-sec-title">Thống kê cuộc trò chuyện</div>
              <div class="vr-stat-strip">
                <div class="vr-stat-cell"><b id="vr-s-ai">0</b><span>Phản hồi AI</span></div>
                <div class="vr-stat-cell"><b id="vr-s-words">0</b><span>Words</span></div>
                <div class="vr-stat-cell"><b id="vr-s-tok">0</b><span>Tokens</span></div>
              </div>
            </div>
            <div class="vr-sec">
              <label class="vr-check-row">
                <div>Ẩn khối Thinking (Thought)<small>Ẩn hoàn toàn khung suy nghĩ & dòng Model trống</small></div>
                <input type="checkbox" id="vr-chk-thinking">
              </label>
              <label class="vr-check-row">
                <div>Hiện bộ đếm trên từng tin nhắn<small>Token · Words · Số lượt phản hồi</small></div>
                <input type="checkbox" id="vr-chk-turn">
              </label>
              <label class="vr-check-row">
                <div>Hiện thanh đếm nổi góc màn hình<small>Góc trên bên phải trang chat</small></div>
                <input type="checkbox" id="vr-chk-float">
              </label>
              <div class="vr-row" style="margin-top:8px; flex-wrap:nowrap;">
                <div style="flex:1">
                  <div style="font-size:12px; color:var(--vr-muted); font-style:italic; margin-bottom:3px;">Nhãn User</div>
                  <input class="vr-input" id="vr-in-ulabel">
                </div>
                <div style="flex:1">
                  <div style="font-size:12px; color:var(--vr-muted); font-style:italic; margin-bottom:3px;">Tiền tố AI</div>
                  <input class="vr-input" id="vr-in-aprefix">
                </div>
              </div>
            </div>
            <div class="vr-sec">
              <div class="vr-row">
                <button class="vr-btn" id="vr-act-reset-pos">Đặt lại vị trí</button>
                <button class="vr-btn" id="vr-act-reset-all" style="color:var(--vr-warn-text); border-color:var(--vr-warn-border);">Khôi phục mặc định</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(menu);
    }

    wireEvents(orb, musicOrb, musicDock, menu);
    clampBox(orb, cfg.orbPos, (vw) => ({ x: Math.min(182, vw - 102), y: 14 }));
    clampBox(musicOrb, cfg.musicOrbPos, (vw) => ({ x: Math.min(228, vw - 56), y: 14 }));
    clampBox(musicDock, cfg.musicDockPos, (vw, vh) => ({
      x: Math.max(8, vw - Math.min(334, vw - 16) - 14),
      y: Math.max(66, vh - 290)
    }));
    syncBgStageSize();
  }

  function wireEvents(orb, musicOrb, musicDock, menu) {
    makeDraggable(orb, orb, (p) => { cfg.orbPos = p; saveCfg(); }, () => {
      const open = !menu.classList.contains('vr-open');
      menu.classList.toggle('vr-open', open);
      if (open) {
        refreshCounters(); syncControls(); renderGithubBgChips(); refreshAllThumbnails(); renderMusicLists();
        clampBox(menu, cfg.menuPos, (vw, vh, r) => ({
          x: Math.round((vw - (r.width || 384)) / 2),
          y: Math.max(24, Math.round((vh - Math.min(640, vh * 0.8)) / 2))
        }));
      }
    });

    makeDraggable(musicOrb, musicOrb, (p) => { cfg.musicOrbPos = p; saveCfg(); }, () => {
      if (!cfg.musicEnabled) {
        cfg.musicEnabled = true; cfg.musicDockOpen = true; saveCfg(); syncMusicPlayer(); syncControls();
        toast('Đã bật Velvet Lounge Audio ♪'); return;
      }
      cfg.musicDockOpen = !cfg.musicDockOpen; saveCfg(); syncMusicPlayer();
      if (!cfg.musicDockOpen) toast('Đã thu gọn khung phát — nhạc vẫn chạy nền ♪');
    });

    makeDraggable(document.getElementById('vr-dock-drag'), musicDock, (p) => { cfg.musicDockPos = p; saveCfg(); });
    makeDraggable(document.getElementById('vr-cover'), menu, (p) => { cfg.menuPos = p; saveCfg(); });

    document.getElementById('vr-dock-min').addEventListener('click', () => {
      cfg.musicDockOpen = false; saveCfg(); syncMusicPlayer(); toast('Đã ẩn khung phát — bấm ♪ để mở lại');
    });
    document.getElementById('vr-dock-power').addEventListener('click', () => {
      cfg.musicEnabled = false; cfg.musicDockOpen = false; saveCfg(); syncMusicPlayer(); syncControls(); toast('Đã tắt nhạc nền');
    });
    document.getElementById('vr-dock-expand').addEventListener('click', () => {
      cfg.musicDockExpanded = !cfg.musicDockExpanded; saveCfg(); syncMusicPlayer();
    });
    document.getElementById('vr-dock-quick').addEventListener('click', (e) => {
      const btn = e.target.closest('.vr-qpill');
      if (!btn) return;
      const item = cfg.musicPlaylists.find((x) => x.id === btn.dataset.mid);
      if (item) playMusicItem(item.url, item.title, false);
    });

    document.getElementById('vr-btn-close').addEventListener('click', () => menu.classList.remove('vr-open'));
    document.getElementById('vr-btn-center').addEventListener('click', () => {
      cfg.menuPos = null; saveCfg();
      clampBox(menu, null, (vw, vh, r) => ({ x: Math.round((vw - r.width) / 2), y: Math.max(24, Math.round((vh - r.height) / 2)) }));
      toast('Đã đưa ô menu về giữa màn hình');
    });

    menu.querySelectorAll('.vr-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.tab;
        menu.querySelectorAll('.vr-tab').forEach((b) => b.classList.toggle('vr-active', b === btn));
        menu.querySelectorAll('.vr-pane').forEach((p) => p.classList.toggle('vr-active', p.dataset.pane === k));
      });
    });

    document.getElementById('vr-act-gh-sync').addEventListener('click', () => {
      cfg.githubRepo = document.getElementById('vr-in-gh-repo').value.trim() || DEFAULT_CFG.githubRepo;
      saveCfg(); syncGithubRepo(true);
    });

    document.getElementById('vr-gh-chips').addEventListener('click', async (e) => {
      const c = e.target.closest('.vr-chip');
      if (!c || !c.dataset.url) return;
      cfg.bgUrl = c.dataset.url; cfg.useCustomBg = true; media.bgData = '';
      await dbSet('bgData', ''); saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips(); syncControls();
    });

    const tGrid = document.getElementById('vr-theme-grid');
    tGrid.innerHTML = THEME_ORDER.map((id) => {
      const t = THEMES[id];
      return `
        <div class="vr-theme-card" data-theme="${id}" data-mode="${t.mode}">
          <div class="vr-theme-thumb" style="background:${t.baseGrad}">
            <img referrerpolicy="no-referrer" alt="">
            <span class="vr-theme-num">${t.num}${t.mode === 'light' ? ' · ☀ LIGHT' : ''}</span>
            <button type="button" class="vr-theme-pick" data-pick="${id}">+ Ảnh</button>
          </div>
          <div class="vr-theme-info">
            <div class="vr-theme-name">${t.name}</div>
            <div class="vr-theme-sub">${t.sub}</div>
          </div>
        </div>
      `;
    }).join('');

    let pendingSingleTheme = null;
    const singleFileIn = document.getElementById('vr-file-single-theme');
    tGrid.addEventListener('click', (e) => {
      const pickBtn = e.target.closest('.vr-theme-pick');
      if (pickBtn) { e.stopPropagation(); pendingSingleTheme = pickBtn.dataset.pick; singleFileIn.click(); return; }
      const card = e.target.closest('.vr-theme-card');
      if (!card) return;
      cfg.theme = card.dataset.theme; cfg.useCustomBg = false; saveCfg(); currentBgUrl = ''; applyTheme(); syncControls();
      toast(`Đã chuyển sang ${THEMES[cfg.theme].name} ♥`);
    });

    singleFileIn.addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f || !pendingSingleTheme) return;
      const targetId = pendingSingleTheme;
      const dataUrl = await fileToDataUrl(f, 1440);
      themeImages[targetId] = dataUrl; await dbSet('theme_' + targetId, dataUrl);
      cfg.theme = targetId; cfg.useCustomBg = false; saveCfg(); currentBgUrl = '';
      refreshAllThumbnails(); applyTheme(); syncControls();
      toast(`Đã gắn ảnh cho ${THEMES[targetId].num} · ${THEMES[targetId].name} ✓`);
      e.target.value = '';
    });

    const batchFileIn = document.getElementById('vr-file-batch');
    document.getElementById('vr-act-batch-up').addEventListener('click', () => batchFileIn.click());
    batchFileIn.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      const limit = Math.min(files.length, THEME_ORDER.length);
      toast(`Đang lưu ${limit} ảnh vào các chủ đề…`);
      for (let i = 0; i < limit; i++) {
        const id = THEME_ORDER[i];
        const dataUrl = await fileToDataUrl(files[i], 1440);
        themeImages[id] = dataUrl; await dbSet('theme_' + id, dataUrl);
      }
      cfg.useCustomBg = false; saveCfg(); currentBgUrl = '';
      refreshAllThumbnails(); applyTheme(); syncControls();
      toast(`Đã nạp xong ${limit} ảnh từ máy ✓`);
      e.target.value = '';
    });

    document.getElementById('vr-act-cover-url').addEventListener('click', async () => {
      const u = document.getElementById('vr-in-cover-url').value.trim();
      if (!u) return toast('Hãy dán link ảnh bìa trước');
      cfg.coverUrl = u; cfg.useCustomCover = true; media.coverData = '';
      await dbSet('coverData', ''); saveCfg(); applyTheme(); toast('Đang nạp ảnh bìa mới…');
    });
    document.getElementById('vr-act-cover-up').addEventListener('click', () => document.getElementById('vr-file-cover').click());
    document.getElementById('vr-file-cover').addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      media.coverData = await fileToDataUrl(f, 1000); await dbSet('coverData', media.coverData);
      cfg.useCustomCover = true; saveCfg(); applyTheme(); toast('Đã gắn ảnh bìa riêng'); e.target.value = '';
    });
    document.getElementById('vr-act-cover-reset').addEventListener('click', async () => {
      cfg.useCustomCover = false; cfg.coverUrl = ''; media.coverData = '';
      await dbSet('coverData', ''); saveCfg(); applyTheme(); syncControls(); toast('Ảnh bìa đã đồng bộ theo chủ đề');
    });

    document.getElementById('vr-act-bg-url').addEventListener('click', async () => {
      const u = document.getElementById('vr-in-bg-url').value.trim();
      if (!u) return toast('Hãy dán link ảnh nền trước');
      cfg.bgUrl = u; cfg.useCustomBg = true; media.bgData = '';
      await dbSet('bgData', ''); saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips(); toast('Đang nạp ảnh nền mới…');
    });
    document.getElementById('vr-act-bg-up').addEventListener('click', () => document.getElementById('vr-file-bg').click());
    document.getElementById('vr-file-bg').addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      media.bgData = await fileToDataUrl(f, 1500); await dbSet('bgData', media.bgData);
      cfg.useCustomBg = true; saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips(); toast('Đã gắn ảnh nền riêng'); e.target.value = '';
    });
    document.getElementById('vr-act-bg-clear').addEventListener('click', async () => {
      cfg.useCustomBg = false; cfg.bgUrl = ''; media.bgData = '';
      await dbSet('bgData', ''); saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips(); syncControls();
      toast('Đã quay về ảnh của chủ đề đang chọn');
    });

    /* Tab Âm nhạc */
    document.getElementById('vr-chk-music').addEventListener('change', (e) => {
      cfg.musicEnabled = e.target.checked;
      if (cfg.musicEnabled) cfg.musicDockOpen = true;
      saveCfg(); syncMusicPlayer(); toast(cfg.musicEnabled ? 'Đã bật nhạc nền ♪' : 'Đã tắt nhạc nền');
    });
    document.getElementById('vr-act-dock-toggle').addEventListener('click', () => {
      if (!cfg.musicEnabled) { cfg.musicEnabled = true; cfg.musicDockOpen = true; }
      else cfg.musicDockOpen = !cfg.musicDockOpen;
      saveCfg(); syncMusicPlayer(); syncControls();
    });
    document.getElementById('vr-act-dock-expand').addEventListener('click', () => {
      cfg.musicDockExpanded = !cfg.musicDockExpanded;
      if (cfg.musicEnabled) cfg.musicDockOpen = true;
      saveCfg(); syncMusicPlayer();
    });
    document.getElementById('vr-act-music-default').addEventListener('click', () => {
      playMusicItem(DEFAULT_TRACK.url, DEFAULT_TRACK.title, true);
    });
    document.getElementById('vr-act-music-play').addEventListener('click', () => {
      const u = document.getElementById('vr-in-music-url').value.trim();
      const t = document.getElementById('vr-in-music-title').value.trim();
      if (!u) return toast('Hãy dán link bài hát hoặc Playlist trước nhé');
      playMusicItem(u, t, false);
    });
    document.getElementById('vr-act-music-save').addEventListener('click', async () => {
      const u = document.getElementById('vr-in-music-url').value.trim();
      const t = document.getElementById('vr-in-music-title').value.trim();
      if (!u) return toast('Hãy dán link bài hát hoặc Playlist trước nhé');
      await playMusicItem(u, t, true);
      document.getElementById('vr-in-music-url').value = '';
      document.getElementById('vr-in-music-title').value = '';
    });
    document.getElementById('vr-act-music-file').addEventListener('click', () => document.getElementById('vr-file-audio').click());
    document.getElementById('vr-file-audio').addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      toast(f.size > 22 * 1024 * 1024 ? 'File nhạc hơi lớn (>22MB) — đang nạp…' : 'Đang nạp file nhạc từ máy…');
      const dataUrl = await blobToDataUrl(f);
      const name = f.name.replace(/\.[^.]+$/, '');
      media.audioData = dataUrl; media.audioName = name;
      await dbSet('audioData', dataUrl); await dbSet('audioName', name);
      currentLoadedMusicKey = '';
      await playMusicItem('local:audio', name, true);
      e.target.value = '';
    });
    document.getElementById('vr-music-list').addEventListener('click', (e) => {
      const delBtn = e.target.closest('.vr-music-del');
      if (delBtn) {
        e.stopPropagation();
        cfg.musicPlaylists = cfg.musicPlaylists.filter((x) => x.id !== delBtn.dataset.del);
        saveCfg(); renderMusicLists(); toast('Đã xóa khỏi danh sách phát'); return;
      }
      const row = e.target.closest('.vr-music-item');
      if (!row) return;
      const item = cfg.musicPlaylists.find((x) => x.id === row.dataset.mid);
      if (item) playMusicItem(item.url, item.title, false);
    });

    const bindRng = (id, key, parse = Number) => {
      document.getElementById(id).addEventListener('input', (e) => { cfg[key] = parse(e.target.value); saveCfg(); applyTheme(); syncControls(); });
    };
    bindRng('vr-r-tint', 'bgTint'); bindRng('vr-r-blur', 'bgBlur'); bindRng('vr-r-card', 'cardOpacity');
    bindRng('vr-r-width', 'chatWidth'); bindRng('vr-r-size', 'fontSize', parseFloat); bindRng('vr-r-lh', 'lineHeight', parseFloat);

    const selFont = document.getElementById('vr-sel-font');
    selFont.innerHTML = CHAT_FONTS.map((f) => `<option value="${f.id}">${f.label}</option>`).join('');
    selFont.addEventListener('change', () => { cfg.chatFont = selFont.value; cfg.customChatFont = ''; saveCfg(); applyTheme(); syncControls(); });
    document.getElementById('vr-act-cfont').addEventListener('click', () => {
      cfg.customChatFont = document.getElementById('vr-in-cfont').value.trim(); saveCfg(); applyTheme();
      toast(cfg.customChatFont ? `Đã nạp font ${cfg.customChatFont}` : 'Dùng lại font trong danh sách');
    });

    const idleWrap = document.getElementById('vr-idle-chips');
    idleWrap.innerHTML = ['Seduce', 'Whisper', 'Pour Drink', 'Stay Close', 'After Dark'].map((s) => `<button class="vr-chip" data-t="${s}">${s}</button>`).join('');
    idleWrap.addEventListener('click', (e) => { const c = e.target.closest('.vr-chip'); if (!c) return; cfg.btnIdle = c.dataset.t; saveCfg(); applyTheme(); syncControls(); });
    const runWrap = document.getElementById('vr-run-chips');
    runWrap.innerHTML = ['Neon lights flickering…', 'Slow beat playing…', 'Whispering back…', 'Midnight unfolds…'].map((s) => `<button class="vr-chip" data-t="${s}">${s}</button>`).join('');
    runWrap.addEventListener('click', (e) => { const c = e.target.closest('.vr-chip'); if (!c) return; cfg.btnRunning = c.dataset.t; saveCfg(); applyTheme(); syncControls(); });
    const phWrap = document.getElementById('vr-ph-chips');
    phWrap.innerHTML = PLACEHOLDER_PRESETS.map((s) => `<button class="vr-chip" data-t="${s}">${s}</button>`).join('');
    phWrap.addEventListener('click', (e) => { const c = e.target.closest('.vr-chip'); if (!c) return; cfg.placeholder = c.dataset.t; saveCfg(); applyTheme(); syncControls(); });

    const bindIn = (id, key) => { document.getElementById(id).addEventListener('input', (e) => { cfg[key] = e.target.value; saveCfg(); applyTheme(); }); };
    bindIn('vr-in-idle', 'btnIdle'); bindIn('vr-in-run', 'btnRunning'); bindIn('vr-in-ph', 'placeholder');
    bindIn('vr-in-ulabel', 'userLabel'); bindIn('vr-in-aprefix', 'aiPrefix');

    const bindChk = (id, key) => { document.getElementById(id).addEventListener('change', (e) => { cfg[key] = e.target.checked; saveCfg(); applyTheme(); }); };
    bindChk('vr-chk-misclick', 'antiMisclick'); bindChk('vr-chk-thinking', 'hideThinking');
    bindChk('vr-chk-turn', 'showTurnStats'); bindChk('vr-chk-float', 'showFloatStats');

    document.getElementById('vr-act-reset-pos').addEventListener('click', () => {
      cfg.orbPos = null; cfg.menuPos = null; cfg.musicOrbPos = null; cfg.musicDockPos = null; saveCfg();
      clampBox(orb, null, (vw) => ({ x: Math.min(182, vw - 102), y: 14 }));
      clampBox(musicOrb, null, (vw) => ({ x: Math.min(228, vw - 56), y: 14 }));
      clampBox(musicDock, null, (vw, vh) => ({ x: Math.max(8, vw - Math.min(334, vw - 16) - 14), y: Math.max(66, vh - 290) }));
      clampBox(menu, null, (vw, vh, r) => ({ x: Math.round((vw - r.width) / 2), y: Math.max(24, Math.round((vh - r.height) / 2)) }));
      toast('Đã đặt lại vị trí nút, máy nhạc & menu');
    });

    document.getElementById('vr-act-reset-all').addEventListener('click', async () => {
      if (!confirm('Khôi phục toàn bộ cài đặt & danh sách nhạc mặc định?')) return;
      cfg = normalizeCfg(null);
      media = { bgData: '', coverData: '', audioData: '', audioName: '' };
      await dbSet('bgData', ''); await dbSet('coverData', ''); await dbSet('audioData', ''); await dbSet('audioName', '');
      for (const id of THEME_ORDER) { delete themeImages[id]; await dbSet('theme_' + id, ''); }
      try { localStorage.removeItem(GH_CACHE_KEY); localStorage.removeItem(SC_CACHE_KEY); } catch {}
      saveCfg(); currentBgUrl = ''; currentLoadedMusicKey = '';
      applyTheme(); syncMusicPlayer(); syncControls(); syncGithubRepo(false);
      toast('Đã khôi phục mặc định');
    });

    window.addEventListener('resize', () => {
      syncBgStageSize();
      clampBox(orb, cfg.orbPos, (vw) => ({ x: Math.min(182, vw - 102), y: 14 }));
      clampBox(musicOrb, cfg.musicOrbPos, (vw) => ({ x: Math.min(228, vw - 56), y: 14 }));
      clampBox(musicDock, cfg.musicDockPos, (vw, vh) => ({ x: Math.max(8, vw - Math.min(334, vw - 16) - 14), y: Math.max(66, vh - 290) }));
      if (menu.classList.contains('vr-open')) {
        clampBox(menu, cfg.menuPos, (vw, vh, r) => ({ x: Math.round((vw - r.width) / 2), y: Math.max(24, Math.round((vh - r.height) / 2)) }));
      }
    });
  }

  function syncControls() {
    document.querySelectorAll('.vr-theme-card').forEach((el) => el.classList.toggle('vr-selected', el.dataset.theme === cfg.theme));
    const v = (id, val) => { const e = document.getElementById(id); if (e) e.value = val; };
    const t = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
    const c = (id, chk) => { const e = document.getElementById(id); if (e) e.checked = !!chk; };
    v('vr-in-gh-repo', cfg.githubRepo); v('vr-in-cover-url', cfg.coverUrl); v('vr-in-bg-url', cfg.bgUrl);
    v('vr-r-tint', cfg.bgTint); t('vr-v-tint', `${cfg.bgTint}%`);
    v('vr-r-blur', cfg.bgBlur); t('vr-v-blur', `${cfg.bgBlur}px`);
    v('vr-r-card', cfg.cardOpacity); t('vr-v-card', `${cfg.cardOpacity}%`);
    v('vr-r-width', cfg.chatWidth); t('vr-v-width', `${cfg.chatWidth}px`);
    v('vr-sel-font', cfg.chatFont); v('vr-in-cfont', cfg.customChatFont);
    v('vr-r-size', cfg.fontSize); t('vr-v-size', `${cfg.fontSize}px`);
    v('vr-r-lh', cfg.lineHeight); t('vr-v-lh', `${cfg.lineHeight}`);
    v('vr-in-idle', cfg.btnIdle); v('vr-in-run', cfg.btnRunning); v('vr-in-ph', cfg.placeholder);
    v('vr-in-ulabel', cfg.userLabel); v('vr-in-aprefix', cfg.aiPrefix);
    c('vr-chk-misclick', cfg.antiMisclick); c('vr-chk-thinking', cfg.hideThinking);
    c('vr-chk-turn', cfg.showTurnStats); c('vr-chk-float', cfg.showFloatStats); c('vr-chk-music', cfg.musicEnabled);
  }

  /* =========================================================================
   * 13. QUAN SÁT DOM SIÊU NHẸ & KHỞI CHẠY
   * ========================================================================= */
  function startObserver() {
    let timer = null, scrollTimer = null, lastScrollTs = 0;
    const runLight = () => {
      timer = null;
      if (performance.now() - lastScrollTs < 420) { timer = setTimeout(runLight, 450); return; }
      nukeFrozenLake(); enhancePromptBar(); refreshCounters(false);
    };
    const mo = new MutationObserver(() => {
      if (timer || performance.now() - lastScrollTs < 420) return;
      timer = setTimeout(runLight, 600);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const checkScrollEnd = () => {
      const gap = performance.now() - lastScrollTs;
      if (gap < 400) { scrollTimer = setTimeout(checkScrollEnd, 420 - gap); return; }
      scrollTimer = null; refreshCounters(false);
    };
    document.addEventListener('scroll', () => {
      lastScrollTs = performance.now();
      if (!scrollTimer) scrollTimer = setTimeout(checkScrollEnd, 420);
    }, { passive: true, capture: true });

    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('button, a')) {
        setTimeout(() => { tagSidebarsAndHistory(); snipeBackgroundBlockers(); }, 100);
        setTimeout(() => { tagSidebarsAndHistory(); snipeBackgroundBlockers(); }, 400);
      }
    }, { passive: true });

    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.closest && e.target.closest('ms-chat-turn textarea, ms-chat-turn [contenteditable]')) document.body.classList.add('vr-editing-turn');
    }, true);
    document.addEventListener('focusout', () => {
      setTimeout(() => {
        const ae = document.activeElement;
        if (!ae || !ae.closest || !ae.closest('ms-chat-turn textarea, ms-chat-turn [contenteditable]')) document.body.classList.remove('vr-editing-turn');
      }, 60);
    }, true);

    setInterval(() => { if (performance.now() - lastScrollTs >= 500) updateRunButtons(); }, 900);
  }

  async function init() {
    await loadPersistedCfg();
    loadFont('Alex Brush'); loadFont('Great Vibes'); loadFont('Cormorant Garamond');
    loadFont('Dancing Script'); loadFont('Nunito'); loadFont(cfg.customChatFont || cfg.chatFont);
    injectStyles();
    nukeFrozenLake();
    await loadAllSavedLocalMedia();
    const cacheState = loadGithubCache();
    buildUI();
    initAntiMisclick();
    applyTheme();
    syncMusicPlayer();
    syncControls();
    renderGithubBgChips();
    refreshAllThumbnails();
    renderMusicLists();
    startObserver();
    setTimeout(() => { snipeBackgroundBlockers(); refreshCounters(true); }, 600);
    setTimeout(() => { snipeBackgroundBlockers(); refreshCounters(true); }, 1600);
    setTimeout(() => { snipeBackgroundBlockers(); refreshCounters(true); }, 3000);
    if (!cacheState.ok || !cacheState.fresh) syncGithubRepo(false);
    else if (!cacheState.hasLight) detectAndAssignBrightestImage(githubGallery);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
