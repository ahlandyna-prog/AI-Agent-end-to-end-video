(() => {
  'use strict';

  // Keep inline stylesheet last in <head> even if /preload.js injects host styles
  const ownInlineCss = document.getElementById('sogtm-inline-css');
  if (ownInlineCss && document.head) document.head.appendChild(ownInlineCss);

  const THREE = window.THREE;
  const OrbitControls = THREE?.OrbitControls;
  const RoundedBoxGeometry = THREE?.RoundedBoxGeometry;

  async function apiGetJson(path) {
    const f = window.sidecar?.fetch ? window.sidecar.fetch.bind(window.sidecar) : fetch;
    const res = await f(path, { method: 'GET' });
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    return res.json();
  }

  async function apiPostJson(path, payload) {
    const f = window.sidecar?.fetch ? window.sidecar.fetch.bind(window.sidecar) : fetch;
    const res = await f(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {}),
    });
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    return res.json();
  }

  const nfIdInt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
  const nfIdDec = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nfNum = new Intl.NumberFormat('id-ID');
  const nfUsd2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const fmtRp = (val, { senForSmall = true } = {}) => {
    const v = Math.max(0, Number(val) || 0);
    if (v === 0) return 'Rp0';
    if (senForSmall && v > 0 && v < 10) return `Rp${nfIdDec.format(v)}`;
    return `Rp${nfIdInt.format(Math.round(v))}`;
  };

  const fmtRpSebutan = (val) => {
    const v = Math.max(0, Number(val) || 0);
    if (v < 1e6) return '';
    const scales = [
      [1e18, 'kuintiliun'],
      [1e15, 'kuadriliun'],
      [1e12, 'triliun'],
      [1e9, 'miliar'],
      [1e6, 'juta'],
    ];
    for (const [unit, label] of scales) {
      if (v >= unit) {
        const scaled = v / unit;
        const maxFrac = scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2;
        const numStr = new Intl.NumberFormat('id-ID', {
          minimumFractionDigits: 0,
          maximumFractionDigits: maxFrac,
        }).format(scaled);
        return `Rp${numStr} ${label}`;
      }
    }
    return '';
  };

  const fmtUsd = (val) => {
    const v = Math.max(0, Number(val) || 0);
    if (v === 0) return '$0.00';
    if (v < 0.01) return `$${v.toFixed(4)}`;
    return `$${nfUsd2.format(v)}`;
  };

  const fmtTokCompact = (n) => {
    const v = Math.max(0, Number(n) || 0);
    if (v >= 1e9) return `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(v / 1e9)} M`;
    if (v >= 1e6) return `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(v / 1e6)} jt`;
    if (v >= 1e3) return `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(v / 1e3)} rb`;
    return nfNum.format(Math.round(v));
  };

  const toStudioSlug = (s) =>
    String(s || '').trim().toLowerCase().replace(/[^a-z0-9._-]+/g, '-');

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtTime(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  // Jadwal Shalat Astronomis Kota Bandung (6.9175°S, 107.6191°E, WIB / GMT+7) — 0 Kredit
  const BANDUNG_TZ = 7;
  const BANDUNG_LAT = -6.9175;
  const BANDUNG_LNG = 107.6191;
  const rad = (deg) => (deg * Math.PI) / 180;
  const deg = (r) => (r * 180) / Math.PI;
  const fmtHHMM = (mins) => {
    const m = ((Math.round(mins) % 1440) + 1440) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  };

  function getBandungWibClock() {
    try {
      const d = new Date();
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(d);
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const h = Number(map.hour) % 24;
      const m = Number(map.minute);
      return {
        year: Number(map.year),
        month: Number(map.month),
        day: Number(map.day),
        nowMin: h * 60 + m,
        nowHHMM: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
      };
    } catch {
      const d = new Date();
      return {
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        day: d.getDate(),
        nowMin: d.getHours() * 60 + d.getMinutes(),
        nowHHMM: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`,
      };
    }
  }

  function computeBandungPrayers() {
    const clk = getBandungWibClock();
    const startOfYear = Date.UTC(clk.year, 0, 1);
    const todayUtc = Date.UTC(clk.year, clk.month - 1, clk.day);
    const doy = Math.floor((todayUtc - startOfYear) / 86400000) + 1;
    const B = ((2 * Math.PI) / 365) * (doy - 81);
    const declDeg = 23.45 * Math.sin(((2 * Math.PI) / 365) * (doy + 284));
    const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    const solarNoonMin = 720 + 4 * (BANDUNG_TZ * 15 - BANDUNG_LNG) - eot;

    const hourAngleMin = (elevDeg) => {
      const cosH =
        (Math.sin(rad(elevDeg)) - Math.sin(rad(BANDUNG_LAT)) * Math.sin(rad(declDeg))) /
        (Math.cos(rad(BANDUNG_LAT)) * Math.cos(rad(declDeg)));
      if (cosH < -1 || cosH > 1) return 360;
      return deg(Math.acos(cosH)) * 4;
    };

    const dzuhurMin = solarNoonMin + 3;
    const ashrElevDeg = deg(Math.atan(1 / (1 + Math.tan(Math.abs(rad(BANDUNG_LAT - declDeg))))));
    const prayers = [
      { id: 'subuh',   name: 'Subuh',   min: Math.round(solarNoonMin - hourAngleMin(-20) + 2),        win: 30 },
      { id: 'dzuhur',  name: 'Dzuhur',  min: Math.round(dzuhurMin),                                   win: 30 },
      { id: 'ashar',   name: 'Ashar',   min: Math.round(solarNoonMin + hourAngleMin(ashrElevDeg) + 2), win: 30 },
      { id: 'maghrib', name: 'Maghrib', min: Math.round(solarNoonMin + hourAngleMin(-1.79) + 2),      win: 25 },
      { id: 'isya',    name: 'Isya',    min: Math.round(solarNoonMin + hourAngleMin(-18) + 2),        win: 30 },
    ].map((p) => ({ ...p, hhmm: fmtHHMM(p.min) }));

    const activePrayer = prayers.find((p) => clk.nowMin >= p.min && clk.nowMin < p.min + p.win) || null;
    const nextPrayer = prayers.find((p) => p.min > clk.nowMin) || { ...prayers[0], tomorrow: true };
    return { nowHHMM: clk.nowHHMM, nowMin: clk.nowMin, prayers, activePrayer, nextPrayer };
  }

  // ── Core App State ─────────────────────────────────────────────────────────
  const getHostConv = () =>
    window.sidecar?.conversationId || new URLSearchParams(window.location.search).get('conversationId') || '';

  let sessionMode = 'auto';
  let officeSimMode = 'auto';
  let latestState = null;
  let pendingStateDuringDrag = null;
  let initialUiBuildMtime = 0;
  let activeTab = 'office';
  let isLight = false;
  let panMode = false;
  let animEnabled = localStorage.getItem('sogtm_office_anim') !== 'off';
  let isCameraDragging = false;
  let selectedAgentId = '';
  let snapAgentsNextSync = false;

  // Cross-panel instant sync channel (Modul 2.3)
  const brainSyncChannel = typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel('sogtm_brain_sync')
    : null;

  // ── Host Agent Message Dispatcher ──────────────────────────────────────────
  async function dispatchPromptToHostAgent(prompt, explicitConvId = '') {
    if (!prompt) return false;
    const chosenConv = String(explicitConvId || '').trim();
    const hostConv = getHostConv();
    const targetConv = chosenConv || (sessionMode !== 'auto' ? sessionMode : (hostConv || latestState?.conversationId || ''));
    if (chosenConv) {
      sessionMode = chosenConv;
      const ss = document.getElementById('session-select');
      if (ss && [...ss.options].some((o) => o.value === chosenConv)) ss.value = chosenConv;
    }

    if (window.sidecar?.fetch && targetConv && targetConv !== hostConv && typeof window.sidecar?.agent?.getConversationMetadata === 'function') {
      try {
        const metaData = await window.sidecar.agent.getConversationMetadata(targetConv).catch(() => null);
        const metaEv = metaData?.response?.conversationMetadata || metaData?.response?.conversation_metadata;
        const targetProjId = metaEv?.metadata?.projectId || metaEv?.metadata?.project_id || '';
        const res = await window.sidecar.fetch('/_sidecar/send-message', {
          method: 'POST',
          body: JSON.stringify({
            conversationId: targetConv,
            message: prompt,
            ...(targetProjId ? { projectId: targetProjId } : {}),
          }),
        });
        if (res.ok) {
          const rj = await res.json().catch(() => ({}));
          if (!rj?.error) {
            try { window.sidecar.ui?.toggleConversation?.(targetConv); } catch {}
            return true;
          }
        }
      } catch {}
    }

    if (window.sidecar?.agent?.sendMessage) {
      try {
        const r = await window.sidecar.agent.sendMessage(prompt, targetConv || undefined);
        if (!r || !r.error) {
          if (chosenConv && chosenConv !== hostConv) {
            try { window.sidecar.ui?.toggleConversation?.(chosenConv); } catch {}
          }
          return true;
        }
      } catch (e) {
        console.warn('sidecar.agent.sendMessage failed:', e);
      }
    }
    return false;
  }

  window.addEventListener('message', async (ev) => {
    const d = ev.data;
    if (!d || d.type !== 'sogtm-studio-dispatch' || !d.prompt) return;
    if (ev.origin && !/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(ev.origin)) return;
    const ok = await dispatchPromptToHostAgent(String(d.prompt), d.targetConversationId || '');
    try {
      ev.source?.postMessage({ type: 'sogtm-studio-dispatch-ack', reqId: d.reqId, ok }, '*');
    } catch {}
    if (ok) {
      const badge = document.getElementById('status-badge');
      if (badge) badge.className = 'status-badge working';
      const stTxt = document.getElementById('status-text');
      if (stTxt) stTxt.textContent = 'AKTIF';
      scheduleNextPoll(600);
    }
  });

  // ── Theme Setup (Icon-Only Toggle) ─────────────────────────────────────────
  const themeBtn = document.getElementById('theme-toggle');
  if (localStorage.getItem('sogtm_office_theme') === 'light') {
    isLight = true;
    document.body.classList.add('light');
  }
  const syncThemeUi = () => {
    if (themeBtn) themeBtn.textContent = isLight ? '🌙' : '☀️';
  };
  syncThemeUi();

  const studioLiveDot = document.getElementById('studio-live-dot');
  const studioSelect = document.getElementById('studio-project-select');
  const studioDrawer = document.getElementById('studio-units-drawer');
  const studioOfflineBox = document.getElementById('studio-offline-box');
  const studioIframe = document.getElementById('studio-inline-iframe');
  const brainFullIframe = document.getElementById('brain-full-iframe');
  const btnStudioExpand = document.getElementById('btn-studio-expand');

  function broadcastThemeToIframes() {
    const payload = { type: 'sogtm-theme-sync', theme: isLight ? 'light' : 'dark' };
    try { studioIframe?.contentWindow?.postMessage(payload, '*'); } catch {}
    try { brainFullIframe?.contentWindow?.postMessage(payload, '*'); } catch {}
  }

  function syncStudioIframeSuspension() {
    const shouldSuspend = activeTab !== 'studio' || document.hidden;
    try {
      studioIframe?.contentWindow?.postMessage({ type: 'sogtm-panel-suspend', suspended: shouldSuspend }, '*');
    } catch {}
  }

  studioIframe?.addEventListener('load', () => {
    broadcastThemeToIframes();
    syncStudioIframeSuspension();
  });
  brainFullIframe?.addEventListener('load', broadcastThemeToIframes);

  // ── :4173 Cross-Origin Bridge Helper ───────────────────────────────────────
  let bridgeIframeEl = null;
  let bridgeReady = false;
  const bridgePending = new Map();

  window.addEventListener('message', (ev) => {
    const d = ev.data;
    if (!d) return;
    if (d.type === 'sogtm-office-bridge-ready') {
      bridgeReady = true;
      return;
    }
    if (d.type === 'sogtm-office-proxy-res' && d.reqId && bridgePending.has(d.reqId)) {
      const p = bridgePending.get(d.reqId);
      bridgePending.delete(d.reqId);
      clearTimeout(p.timer);
      p.resolve(d);
    }
  });

  function ensure4173BridgeFrame() {
    if (bridgeIframeEl) return bridgeIframeEl;
    const ifr = document.createElement('iframe');
    ifr.id = 'sogtm-4173-bridge-frame';
    ifr.style.display = 'none';
    ifr.src = 'http://127.0.0.1:4173/__office/bridge';
    document.body.appendChild(ifr);
    bridgeIframeEl = ifr;
    return ifr;
  }

  async function callOffice4173(path, init = {}) {
    try {
      const resF = await fetch(`http://127.0.0.1:4173${path}`, {
        ...init,
        signal: init.signal || AbortSignal.timeout(1300),
      });
      if (resF && resF.ok) return await resF.json();
    } catch {}
    const ifr = ensure4173BridgeFrame();
    if (!bridgeReady) {
      await new Promise((r) => setTimeout(r, 180));
    }
    return await new Promise((resolve) => {
      const reqId = `br-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const timer = setTimeout(() => {
        bridgePending.delete(reqId);
        resolve(null);
      }, 1300);
      bridgePending.set(reqId, {
        timer,
        resolve: (res) => resolve(res && res.ok ? res.data : null),
      });
      try {
        ifr.contentWindow?.postMessage({
          type: 'sogtm-office-proxy',
          reqId,
          path,
          method: init.method || 'GET',
          headers: init.headers || {},
          body: init.body,
        }, 'http://127.0.0.1:4173');
      } catch {
        clearTimeout(timer);
        bridgePending.delete(reqId);
        resolve(null);
      }
    });
  }

  // ── Tabs, Visibility Hygiene & Quick Jump ──────────────────────────────────
  let activeStudioSlug = '';
  let loadedStudioUrl = '';
  let studioProjectsCache = { ts: 0, items: null };

  function switchTab(name) {
    activeTab = name;
    if (name !== 'studio') {
      document.body.classList.remove('studio-maximized');
      if (btnStudioExpand) btnStudioExpand.textContent = '⛶';
    }
    document.querySelectorAll('.tab').forEach((b) => {
      const on = b.dataset.tab === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${name}`);
    });
    closeInfoPopover();
    syncStudioIframeSuspension();
    syncAnimationLoops();

    if (name === 'office') {
      requestAnimationFrame(() => {
        resize3D();
        requestSingle3DRender();
      });
    } else if (name === 'brain') {
      requestAnimationFrame(() => {
        resizeBrainCanvas();
        syncAnimationLoops();
      });
    } else if (name === 'studio') {
      loadStudioProject(activeStudioSlug || latestState?.projectSlug || '', { ensureOnline: true });
    }
  }

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jump));
  });

  // ── Header Controls & Real PreInvocation Smart Model Router (Modul 5.2) ────
  const sessionSelect = document.getElementById('session-select');
  sessionSelect?.addEventListener('change', () => {
    sessionMode = sessionSelect.value || 'auto';
    pollState();
  });

  const routerToggle = document.getElementById('router-toggle');
  const routerTxt = document.getElementById('router-state-txt');
  const routerTierPill = document.getElementById('router-tier-pill');

  function formatRouterTierShort(tierRaw, enabled) {
    if (!enabled) return 'OFF';
    const t = String(tierRaw || '').toUpperCase();
    if (t.includes('CREATIVE') || t.includes('ARCH')) return 'ARCH';
    if (t.includes('LIGHT') || t.includes('INSPECTION') || t.includes('LITE')) return 'LITE';
    return 'STD';
  }

  routerToggle?.addEventListener('change', async () => {
    const next = Boolean(routerToggle.checked);
    if (routerTxt) routerTxt.textContent = next ? 'ON' : 'OFF';
    if (routerTierPill) routerTierPill.textContent = next ? 'STD' : 'OFF';
    try {
      const ok4173 = await callOffice4173('/__office/toggle-router', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-SOGTM-Studio': '1' },
        body: JSON.stringify({ enabled: next }),
      });
      if (!ok4173) {
        await apiGetJson(`/api/toggle-router?enabled=${next ? 'true' : 'false'}`).catch(() => null);
      }
      await pollState();
    } catch {}
  });

  // ── Smart Non-Spam Notification Center (Modul 5.1) ─────────────────────────
  const notifBtn = document.getElementById('notif-btn');
  const notifBellIc = document.getElementById('notif-bell-ic');
  const notifBadge = document.getElementById('notif-badge');
  const notifDrawer = document.getElementById('notif-drawer');
  const notifListEl = document.getElementById('notif-list');
  const btnNotifDnd = document.getElementById('btn-notif-dnd');
  const btnNotifClear = document.getElementById('btn-notif-clear');
  const btnNotifClose = document.getElementById('btn-notif-close');

  let notifDnd = localStorage.getItem('sogtm_office_dnd') === '1';
  let dismissedNotifIds = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem('sogtm_office_dismissed') || '[]');
    if (Array.isArray(raw)) dismissedNotifIds = new Set(raw);
  } catch {}
  const expandedExplainIds = new Set();

  function saveDismissedNotifs() {
    try {
      const arr = Array.from(dismissedNotifIds).slice(-120);
      localStorage.setItem('sogtm_office_dismissed', JSON.stringify(arr));
    } catch {}
  }

  function syncDndUi() {
    if (btnNotifDnd) {
      btnNotifDnd.classList.toggle('active', notifDnd);
      btnNotifDnd.textContent = notifDnd ? '🔕 DND Aktif' : '🔕 Jangan Ganggu';
    }
    if (notifBellIc) notifBellIc.textContent = notifDnd ? '🔕' : '🔔';
  }
  syncDndUi();

  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDrawer?.classList.toggle('hidden');
  });
  btnNotifClose?.addEventListener('click', () => notifDrawer?.classList.add('hidden'));
  btnNotifDnd?.addEventListener('click', () => {
    notifDnd = !notifDnd;
    localStorage.setItem('sogtm_office_dnd', notifDnd ? '1' : '0');
    syncDndUi();
    if (latestState) renderNotifications(latestState.notifications || []);
  });
  btnNotifClear?.addEventListener('click', () => {
    const items = latestState?.notifications || [];
    for (const it of items) {
      if (it?.id) dismissedNotifIds.add(it.id);
    }
    saveDismissedNotifs();
    renderNotifications(items);
  });

  function renderNotifications(rawItems) {
    const items = (Array.isArray(rawItems) ? rawItems : []).filter((it) => it && !dismissedNotifIds.has(it.id));
    if (notifBadge) {
      if (!notifDnd && items.length > 0) {
        notifBadge.textContent = String(items.length);
        notifBadge.classList.remove('hidden');
      } else {
        notifBadge.classList.add('hidden');
      }
    }
    if (!notifListEl) return;
    if (!items.length) {
      notifListEl.innerHTML = `<div class="empty-row">${notifDnd ? 'Mode Jangan Ganggu aktif · ' : ''}Belum ada notifikasi baru. Semua proses berjalan normal (Rp0 tagihan tambahan).</div>`;
      return;
    }

    const sevLabel = {
      action: 'PERLU PERSETUJUAN',
      warn: 'PERLU DICEK',
      info: 'INFO KONTEKS',
      success: 'SELESAI DIRENDER',
    };

    notifListEl.innerHTML = items.map((n) => {
      const sev = n.severity || 'info';
      const isExp = expandedExplainIds.has(n.id);
      return `
        <div class="notif-card sev-${escapeHtml(sev)}" data-nid="${escapeHtml(n.id)}">
          <div class="nc-top">
            <span class="nc-sev ${escapeHtml(sev)}">${escapeHtml(sevLabel[sev] || 'INFO')}</span>
            <span class="nc-loc">${escapeHtml(n.location || '📍 Studio')}</span>
          </div>
          <div class="nc-title">${escapeHtml(n.title || '')}</div>
          <div class="nc-msg">${escapeHtml(n.message || '')}</div>
          <div class="nc-free">✓ ${escapeHtml(n.freeNote || 'Rp0 tagihan tambahan pada paket langganan bulanan Anda.')}</div>
          <div class="nc-explain ${isExp ? '' : 'hidden'}">${escapeHtml(n.explain || '')}</div>
          <div class="nc-actions">
            <button type="button" class="mini-btn nc-btn-why" data-nid="${escapeHtml(n.id)}">ⓘ Ini maksudnya apa?</button>
            <div style="display:flex;gap:5px;align-items:center">
              <button type="button" class="btn-pri nc-btn-act" data-nid="${escapeHtml(n.id)}" data-target="${escapeHtml(n.actionTarget || '')}" data-slug="${escapeHtml(n.actionSlug || '')}">${escapeHtml(n.actionLabel || 'Buka')}</button>
              <button type="button" class="mini-btn nc-btn-dismiss" data-nid="${escapeHtml(n.id)}" title="Tutup notifikasi ini">✕</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    notifListEl.querySelectorAll('.nc-btn-why').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.nid;
        if (!id) return;
        if (expandedExplainIds.has(id)) expandedExplainIds.delete(id);
        else expandedExplainIds.add(id);
        renderNotifications(rawItems);
      });
    });

    notifListEl.querySelectorAll('.nc-btn-dismiss').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.nid;
        if (!id) return;
        dismissedNotifIds.add(id);
        saveDismissedNotifs();
        renderNotifications(rawItems);
      });
    });

    notifListEl.querySelectorAll('.nc-btn-act').forEach((b) => {
      b.addEventListener('click', () => {
        const tgt = b.dataset.target;
        const slug = b.dataset.slug || '';
        notifDrawer?.classList.add('hidden');
        if (tgt === 'studio') {
          loadStudioProject(slug || latestState?.projectSlug || activeStudioSlug, { switchToTab: true, ensureOnline: true });
        } else if (tgt === 'costs') {
          switchTab('costs');
        } else if (tgt === 'brain') {
          switchTab('brain');
        } else {
          const cid = latestState?.conversationId || getHostConv();
          if (cid) {
            try { window.sidecar?.ui?.toggleConversation?.(cid); } catch {}
          }
        }
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (notifDrawer && !notifDrawer.classList.contains('hidden')) {
      if (!notifDrawer.contains(e.target) && !notifBtn?.contains(e.target)) {
        notifDrawer.classList.add('hidden');
      }
    }
    if (infoPopover && !infoPopover.classList.contains('hidden')) {
      if (!infoPopover.contains(e.target) && !e.target.closest?.('.info-ic-btn')) {
        closeInfoPopover();
      }
    }
  });

  // ── Live Editor (:4173) Host Controls ──────────────────────────────────────
  const openExternal = async (kind, slug = '') => {
    try {
      const qs = new URLSearchParams({ kind });
      if (slug) qs.set('slug', slug);
      return await apiGetJson(`/api/open-external?${qs.toString()}`);
    } catch {
      return { ok: false };
    }
  };

  async function fetchLiveStudioProjects(onlineHint) {
    if (!onlineHint) return studioProjectsCache.items;
    const now = Date.now();
    if (studioProjectsCache.items && now - studioProjectsCache.ts < 8000) {
      return studioProjectsCache.items;
    }
    try {
      const res = await fetch('http://127.0.0.1:4173/projects', { signal: AbortSignal.timeout(1200) });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.projects)) {
          studioProjectsCache = { ts: now, items: data.projects };
        }
      }
    } catch {}
    return studioProjectsCache.items;
  }

  function resolveValidStudioSlug(preferred, units = []) {
    const liveItems = studioProjectsCache.items;
    const validSet = new Set(
      (Array.isArray(liveItems) && liveItems.length ? liveItems : units).map((u) => toStudioSlug(u.studioSlug || u.slug))
    );
    const cand = toStudioSlug(preferred);
    if (cand && (validSet.size === 0 || validSet.has(cand))) return cand;
    if (validSet.has('tc002_l3_kb1_lu2')) return 'tc002_l3_kb1_lu2';
    if (validSet.has('sogtm-demo')) return 'sogtm-demo';
    const firstValid = validSet.values().next().value;
    return firstValid || 'sogtm-demo';
  }

  async function loadStudioProject(preferredSlug = '', { switchToTab = false, ensureOnline = false } = {}) {
    if (switchToTab && activeTab !== 'studio') {
      switchTab('studio');
    }
    const units = latestState?.studio4173?.units || [];
    let online = Boolean(latestState?.studio4173?.online);
    await fetchLiveStudioProjects(online);
    const resolved = resolveValidStudioSlug(preferredSlug || activeStudioSlug || latestState?.projectSlug, units);
    activeStudioSlug = resolved;
    if (studioSelect && Array.from(studioSelect.options).some((o) => o.value === resolved)) {
      studioSelect.value = resolved;
    }
    if (!online && ensureOnline) {
      studioOfflineBox?.classList.remove('hidden');
      const res = await openExternal('studio-ensure', resolved);
      if (res?.online) {
        online = true;
      } else {
        scheduleNextPoll(1500);
        return;
      }
    }
    if (online) {
      studioOfflineBox?.classList.add('hidden');
      const targetUrl = `http://127.0.0.1:4173/p/${resolved}/`;
      if (studioIframe && loadedStudioUrl !== targetUrl) {
        loadedStudioUrl = targetUrl;
        studioIframe.setAttribute('src', targetUrl);
      } else {
        syncStudioIframeSuspension();
      }
    } else {
      studioOfflineBox?.classList.remove('hidden');
    }
  }

  document.getElementById('btn-open-studio-top')?.addEventListener('click', () => {
    loadStudioProject(latestState?.projectSlug || activeStudioSlug, { switchToTab: true, ensureOnline: true });
  });
  studioSelect?.addEventListener('change', () => {
    loadStudioProject(studioSelect.value, { ensureOnline: true });
  });
  document.getElementById('btn-studio-units-toggle')?.addEventListener('click', () => {
    studioDrawer?.classList.toggle('hidden');
  });
  document.getElementById('btn-studio-drawer-close')?.addEventListener('click', () => {
    studioDrawer?.classList.add('hidden');
  });
  btnStudioExpand?.addEventListener('click', () => {
    const maxed = document.body.classList.toggle('studio-maximized');
    btnStudioExpand.textContent = maxed ? '✕' : '⛶';
  });
  document.getElementById('btn-studio-ext')?.addEventListener('click', () => {
    const slug = resolveValidStudioSlug(activeStudioSlug || latestState?.projectSlug, latestState?.studio4173?.units || []);
    openExternal('studio', slug);
  });
  document.getElementById('btn-studio-wake')?.addEventListener('click', async () => {
    const slug = resolveValidStudioSlug(activeStudioSlug || latestState?.projectSlug, latestState?.studio4173?.units || []);
    await openExternal('studio-ensure', slug);
    setTimeout(() => loadStudioProject(slug, { ensureOnline: true }), 1500);
  });

  document.getElementById('btn-brain-browser')?.addEventListener('click', () => openExternal('brain'));
  document.getElementById('btn-brain-modal-ext')?.addEventListener('click', () => openExternal('brain'));

  const brainModal = document.getElementById('brain-full-modal');
  const brainIframe = document.getElementById('brain-full-iframe');
  document.getElementById('btn-brain-inline')?.addEventListener('click', () => {
    if (brainIframe && !brainIframe.getAttribute('src')) {
      brainIframe.setAttribute('src', '/brain-full');
    }
    brainModal?.classList.remove('hidden');
  });
  document.getElementById('btn-brain-modal-close')?.addEventListener('click', () => {
    brainModal?.classList.add('hidden');
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // MODUL 1: 60 FPS ZERO-LAG 3D OFFICE (SHARED MAT + STATIC MATRIX FREEZE + A*)
  // ═══════════════════════════════════════════════════════════════════════════
  const viewportEl = document.getElementById('office-viewport');
  const canvas3d = document.getElementById('office-3d-canvas');
  const labelsLayer = document.getElementById('labels-layer');
  const btnPan = document.getElementById('btn-pan');
  const btnReset = document.getElementById('btn-reset');
  const btnAnimToggle = document.getElementById('btn-anim-toggle');
  const btnReloadOffice = document.getElementById('btn-reload-office');
  const officeSimSelect = document.getElementById('office-sim-mode');
  const officeFpsHint = document.getElementById('office-fps-hint');

  let threeReady = false;
  let renderer, scene, camera, controls;
  let staticGroup = null;
  let dynamicGroup = null;
  let dayObjects = null;
  let agents3d = new Map();
  let windowMaterials = [];
  let serverLedMaterials = [];
  let lampGlowMaterials = [];
  let deskSideGlowMats = [];
  let leaderRingMat = null;
  let commandBeams = [];
  let peerBeams = [];
  let coffeeSteamParticles = [];
  let tvVideoCanvas = null;
  let tvVideoCtx = null;
  let tvVideoTex = null;
  let lastTvDrawMs = 0;
  let lastShadowUpdateMs = 0;
  let officeRafId = 0;
  let singleRenderQueued = false;
  let currentDpr = Math.min(2, window.devicePixelRatio || 1);
  let slowDragFrames = 0;
  let cachedHudTopH = 56;
  let defaultFrameFn = () => {};

  const DEFAULT_CREW = [
    { id: 'orchestrator', name: 'Executive Producer',         color: '#15254E', badgeTheme: 'leader', state: 'Active', active: false, model: 'Orchestrator (Carbon)', task: 'Memimpin Tim & Gate QA' },
    { id: 'intake',       name: 'Scriptwriter & VO Director', color: '#2796A3', badgeTheme: 'teal',   state: 'Active', active: false, model: 'Gemini Flash',          task: 'Standby Naskah & VO' },
    { id: 'storyboard',   name: 'Storyboard & Art Director',  color: '#D97706', badgeTheme: 'amber',  state: 'Active', active: false, model: 'Gemini Pro',            task: 'Menyusun Shot & Metafora' },
    { id: 'talkinghead',  name: 'Presenter & Stage Director', color: '#0284C7', badgeTheme: 'sky',    state: 'Active', active: false, model: 'Gemini Flash',          task: 'Menjaga CleanTH & Framing' },
    { id: 'animator',     name: 'Lead 2D/3D Motion Animator', color: '#057A7C', badgeTheme: 'green',  state: 'Active', active: false, model: 'Gemini Flash',          task: 'Menganimasikan Scene 2.5D/3D' },
    { id: 'sound',        name: 'Audio & Sound Engineer',     color: '#1F2855', badgeTheme: 'purple', state: 'Active', active: false, model: 'Gemini Flash',          task: 'Mix Woven SFX -14 LUFS' },
    { id: 'caption',      name: 'Typography & NLE Editor',    color: '#128C94', badgeTheme: 'cyan',   state: 'Active', active: false, model: 'Gemini Flash',          task: 'Kinetic v3.3 & CapCut #057A7C' },
    { id: 'qc',           name: 'QA & Forensics Auditor',     color: '#E11D48', badgeTheme: 'rose',   state: 'Active', active: false, model: 'Gemini Flash',          task: 'Audit Zero-Overlap & LUFS' },
  ];

  const WORK_STATIONS = {
    orchestrator: { pos: [3.5, 0, -4.82],  facing: 0,            seated: true,  pose: 'work' },
    intake:       { pos: [-5.1, 0, -4.98], facing: 0,            seated: true,  pose: 'work' },
    storyboard:   { pos: [-2.6, 0, -4.98], facing: 0,            seated: true,  pose: 'work' },
    talkinghead:  { pos: [-0.1, 0, -4.98], facing: 0,            seated: true,  pose: 'work' },
    animator:     { pos: [-5.1, 0, -1.88], facing: 0,            seated: true,  pose: 'work' },
    sound:        { pos: [-2.6, 0, -1.88], facing: 0,            seated: true,  pose: 'work' },
    caption:      { pos: [-0.1, 0, -1.88], facing: 0,            seated: true,  pose: 'work' },
    qc:           { pos: [-2.7, 0, 2.65],  facing: 0,            seated: false, pose: 'qc' },
  };

  const BRIEFING_SPOTS = {
    orchestrator: { pos: [6.75, 0, -4.25], facing: Math.PI / 2,  seated: false, pose: 'brief' },
    intake:       { pos: [8.15, 0, -5.25], facing: 0,            seated: true,  pose: 'listen' },
    storyboard:   { pos: [9.4, 0, -5.25],  facing: 0,            seated: true,  pose: 'listen' },
    talkinghead:  { pos: [10.65, 0, -5.25],facing: 0,            seated: true,  pose: 'listen' },
    animator:     { pos: [8.15, 0, -3.25], facing: Math.PI,      seated: true,  pose: 'listen' },
    sound:        { pos: [9.4, 0, -3.25],  facing: Math.PI,      seated: true,  pose: 'listen' },
    caption:      { pos: [10.65, 0, -3.25],facing: Math.PI,      seated: true,  pose: 'listen' },
    qc:           { pos: [11.85, 0, -4.25],facing: -Math.PI / 2, seated: true,  pose: 'listen' },
  };

  const PRAYER_SPOTS = {
    orchestrator: { pos: [-9.85, 0, -4.1],  facing: -Math.PI / 2, seated: false, pose: 'pray' },
    intake:       { pos: [-8.85, 0, -5.35], facing: -Math.PI / 2, seated: false, pose: 'pray' },
    storyboard:   { pos: [-8.85, 0, -4.5],  facing: -Math.PI / 2, seated: false, pose: 'pray' },
    talkinghead:  { pos: [-8.85, 0, -3.65], facing: -Math.PI / 2, seated: false, pose: 'pray' },
    animator:     { pos: [-8.85, 0, -2.8],  facing: -Math.PI / 2, seated: false, pose: 'pray' },
    sound:        { pos: [-7.8, 0, -4.95],  facing: -Math.PI / 2, seated: false, pose: 'pray' },
    caption:      { pos: [-7.8, 0, -4.1],   facing: -Math.PI / 2, seated: false, pose: 'pray' },
    qc:           { pos: [-7.8, 0, -3.25],  facing: -Math.PI / 2, seated: false, pose: 'pray' },
  };

  const IDLE_ACTIVITY_SLOTS = [
    { key: 'espresso', label: 'Seduh Kopi',       pos: [9.45, 0, 5.22],  facing: 0,           seated: false, pose: 'coffee',   note: '☕ Racik Espresso · Diskusi Santai' },
    { key: 'bench_n1', label: 'Kopi di Pantry',   pos: [9.15, 0, 2.48],  facing: 0,           seated: true,  pose: 'coffee',   note: '☕ Review Pacing & Palet CorpU' },
    { key: 'bench_n2', label: 'Diskusi Pantry',   pos: [10.15, 0, 2.48], facing: 0,           seated: true,  pose: 'chat',     note: '💬 Saling Bantu · Woven SFX -14 LUFS' },
    { key: 'bench_s1', label: 'Evaluasi Pantry',  pos: [11.05, 0, 4.22], facing: Math.PI,     seated: true,  pose: 'coffee',   note: '🥐 Evaluasi Transisi Tanpa Overlap' },
    { key: 'tv_1',     label: 'Riset Video TV',   pos: [3.75, 0, 3.92],  facing: Math.PI,     seated: true,  pose: 'tv',       note: '📺 Bedah Referensi Animasi 60fps' },
    { key: 'tv_2',     label: 'Bedah Film TV',    pos: [4.85, 0, 3.92],  facing: Math.PI,     seated: true,  pose: 'tv',       note: '🎬 Cek Komposisi & Kamera Tenang' },
    { key: 'read',     label: 'Baca Memori',      pos: [-9.05, 0, 0.85], facing: Math.PI / 3, seated: true,  pose: 'read',     note: '📖 Baca Dokumen Memori FTS5' },
    { key: 'qc_board', label: 'Cek Papan Tugas',  pos: [-2.7, 0, 2.65],  facing: 0,           seated: false, pose: 'qc',       note: '📋 Periksa Checklist Gate & QC' },
  ];

  const NATURAL_CHAT_LINES = [
    '💬 "VO sync 1:1 sudah presisi!"',
    '💬 "Single caret 0px overlap aman!"',
    '💬 "Woven SFX -14 LUFS jernih!"',
    '💬 "Kamera tenang 0% vertigo siap!"',
    '💬 "Palet Telkom CorpU terkunci!"',
    '💬 "Master MP4 bersih siap :4173!"',
  ];

  // ── Exact AABB Obstacle Table + 2D A* Pathfinding + LOS Smoothing (Modul 1.3)
  // Format: [minX, maxX, minZ, maxZ] in world meters (expanded slightly for body clearance)
  const OBSTACLE_AABBS = [
    //Partitions: Musholla & Executive Producer Glass Suite (doorway open at x: 2.52..3.88, z = -2.15)
    [-6.95, -6.55, -6.85, -2.52],
    [1.38,  1.72,  -6.85, -2.02],
    [5.28,  5.62,  -6.85, -2.02],
    [1.38,  2.48,  -2.30, -2.00],
    [3.92,  5.62,  -2.30, -2.00],
    // 6 Specialist Desks (seats at z = -4.98 and z = -1.88 remain outside desk footprints)
    [-5.98, -4.22, -4.64, -3.74],
    [-3.48, -1.72, -4.64, -3.74],
    [-0.98,  0.78, -4.64, -3.74],
    [-5.98, -4.22, -1.54, -0.64],
    [-3.48, -1.72, -1.54, -0.64],
    [-0.98,  0.78, -1.54, -0.64],
    // Executive Desk & Credenza (corridor open on right x: 4.72..5.22 to reach seat [3.5, -4.82])
    [2.44,  4.56,  -4.52, -3.56],
    [1.68,  2.18,  -5.38, -4.02],
    // Briefing Room Table
    [7.48,  11.32, -4.92, -3.58],
    // West Lounge Bookshelf, Daybed & Dumbbell Rack
    [-10.85,-10.12,-0.12,  1.52],
    [-10.48,-8.42,  2.95,  3.95],
    [-9.42, -8.38,  5.72,  6.18],
    // Server Rack & QC Whiteboard
    [-5.48, -4.52,  2.40,  3.20],
    [-3.52, -1.88,  3.68,  4.06],
    // TV Console, Coffee Table & Sofa Backrest
    [3.04,  5.56,   0.84,  1.48],
    [3.68,  4.92,   2.32,  2.98],
    [3.04,  5.56,   4.26,  4.68],
    // Pantry Long Table, Kitchen Counter & Water Dispenser
    [8.72,  11.48,  2.88,  3.82],
    [8.88,  12.84,  5.82,  6.64],
    [12.62, 13.10,  4.66,  5.14],
  ];

  const ASTAR_MIN_X = -10.45;
  const ASTAR_MAX_X = 12.85;
  const ASTAR_MIN_Z = -6.25;
  const ASTAR_MAX_Z = 6.85;
  const ASTAR_STEP = 0.35;
  const ASTAR_COLS = Math.floor((ASTAR_MAX_X - ASTAR_MIN_X) / ASTAR_STEP) + 1;
  const ASTAR_ROWS = Math.floor((ASTAR_MAX_Z - ASTAR_MIN_Z) / ASTAR_STEP) + 1;
  const astarBlockedGrid = new Uint8Array(ASTAR_COLS * ASTAR_ROWS);

  function isBlockedXZ(x, z, pad = 0.14) {
    if (x < ASTAR_MIN_X || x > ASTAR_MAX_X || z < ASTAR_MIN_Z || z > ASTAR_MAX_Z) return true;
    for (let i = 0; i < OBSTACLE_AABBS.length; i++) {
      const b = OBSTACLE_AABBS[i];
      if (x >= b[0] - pad && x <= b[1] + pad && z >= b[2] - pad && z <= b[3] + pad) {
        return true;
      }
    }
    return false;
  }

  (function buildNavigationGrid() {
    for (let r = 0; r < ASTAR_ROWS; r++) {
      const wz = ASTAR_MIN_Z + r * ASTAR_STEP;
      for (let c = 0; c < ASTAR_COLS; c++) {
        const wx = ASTAR_MIN_X + c * ASTAR_STEP;
        astarBlockedGrid[r * ASTAR_COLS + c] = isBlockedXZ(wx, wz, 0.14) ? 1 : 0;
      }
    }
  })();

  function worldToCell(x, z) {
    const c = Math.max(0, Math.min(ASTAR_COLS - 1, Math.round((x - ASTAR_MIN_X) / ASTAR_STEP)));
    const r = Math.max(0, Math.min(ASTAR_ROWS - 1, Math.round((z - ASTAR_MIN_Z) / ASTAR_STEP)));
    return [c, r];
  }

  function cellToWorld(c, r) {
    return [ASTAR_MIN_X + c * ASTAR_STEP, ASTAR_MIN_Z + r * ASTAR_STEP];
  }

  function findNearestFreeCell(c0, r0) {
    if (!astarBlockedGrid[r0 * ASTAR_COLS + c0]) return [c0, r0];
    for (let radSteps = 1; radSteps <= 6; radSteps++) {
      for (let dr = -radSteps; dr <= radSteps; dr++) {
        for (let dc = -radSteps; dc <= radSteps; dc++) {
          const nc = c0 + dc, nr = r0 + dr;
          if (nc >= 0 && nc < ASTAR_COLS && nr >= 0 && nr < ASTAR_ROWS) {
            if (!astarBlockedGrid[nr * ASTAR_COLS + nc]) return [nc, nr];
          }
        }
      }
    }
    return [c0, r0];
  }

  function hasLineOfSightXZ(x1, z1, x2, z2) {
    const dist = Math.hypot(x2 - x1, z2 - z1);
    const steps = Math.max(2, Math.ceil(dist / 0.16));
    for (let i = 1; i < steps; i++) {
      const u = i / steps;
      if (isBlockedXZ(x1 + (x2 - x1) * u, z1 + (z2 - z1) * u, 0.11)) return false;
    }
    return true;
  }

  function smoothPathLOS(pts) {
    if (pts.length <= 2) return pts;
    const out = [pts[0]];
    let anchor = 0;
    while (anchor < pts.length - 1) {
      let furthest = anchor + 1;
      for (let probe = pts.length - 1; probe > anchor + 1; probe--) {
        if (hasLineOfSightXZ(pts[anchor].x, pts[anchor].z, pts[probe].x, pts[probe].z)) {
          furthest = probe;
          break;
        }
      }
      out.push(pts[furthest]);
      anchor = furthest;
    }
    return out;
  }

  const ASTAR_DIRS = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142],
  ];

  function findPathAStar(startVec, destVec) {
    if (hasLineOfSightXZ(startVec.x, startVec.z, destVec.x, destVec.z)) {
      return [destVec.clone()];
    }
    const [scRaw, srRaw] = worldToCell(startVec.x, startVec.z);
    const [gcRaw, grRaw] = worldToCell(destVec.x, destVec.z);
    const [sc, sr] = findNearestFreeCell(scRaw, srRaw);
    const [gc, gr] = findNearestFreeCell(gcRaw, grRaw);
    const startIdx = sr * ASTAR_COLS + sc;
    const goalIdx = gr * ASTAR_COLS + gc;
    if (startIdx === goalIdx) return [destVec.clone()];

    const total = ASTAR_COLS * ASTAR_ROWS;
    const gScore = new Float32Array(total).fill(1e9);
    const fScore = new Float32Array(total).fill(1e9);
    const cameFrom = new Int32Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const open = [startIdx];

    gScore[startIdx] = 0;
    fScore[startIdx] = Math.hypot(gc - sc, gr - sr);

    let safety = 0;
    while (open.length > 0 && safety++ < 2800) {
      let bestPos = 0;
      let cur = open[0];
      let bestF = fScore[cur];
      for (let i = 1; i < open.length; i++) {
        const idx = open[i];
        if (fScore[idx] < bestF) {
          bestF = fScore[idx];
          cur = idx;
          bestPos = i;
        }
      }
      open[bestPos] = open[open.length - 1];
      open.pop();

      if (cur === goalIdx) {
        const rawPts = [startVec.clone()];
        const rev = [];
        let walk = cur;
        while (walk !== -1 && walk !== startIdx) {
          const r = Math.floor(walk / ASTAR_COLS);
          const c = walk % ASTAR_COLS;
          const [wx, wz] = cellToWorld(c, r);
          rev.push(new THREE.Vector3(wx, 0, wz));
          walk = cameFrom[walk];
        }
        rev.reverse();
        for (const p of rev) rawPts.push(p);
        rawPts[rawPts.length - 1] = destVec.clone();
        const smoothed = smoothPathLOS(rawPts);
        return smoothed.slice(1);
      }

      closed[cur] = 1;
      const cr = Math.floor(cur / ASTAR_COLS);
      const cc = cur % ASTAR_COLS;

      for (let d = 0; d < ASTAR_DIRS.length; d++) {
        const [dc, dr, cost] = ASTAR_DIRS[d];
        const nc = cc + dc;
        const nr = cr + dr;
        if (nc < 0 || nc >= ASTAR_COLS || nr < 0 || nr >= ASTAR_ROWS) continue;
        const nIdx = nr * ASTAR_COLS + nc;
        if (closed[nIdx] || astarBlockedGrid[nIdx]) continue;
        // Prevent diagonal corner-cutting across furniture corners
        if (dc !== 0 && dr !== 0) {
          if (astarBlockedGrid[cr * ASTAR_COLS + nc] || astarBlockedGrid[nr * ASTAR_COLS + cc]) continue;
        }
        const tentativeG = gScore[cur] + cost;
        if (tentativeG < gScore[nIdx]) {
          cameFrom[nIdx] = cur;
          gScore[nIdx] = tentativeG;
          fScore[nIdx] = tentativeG + Math.hypot(gc - nc, gr - nr);
          if (!open.includes(nIdx)) open.push(nIdx);
        }
      }
    }
    return [destVec.clone()];
  }

  // ── Shared Material & Low-Poly Geometry Cache (Modul 1.1) ──────────────────
  const sharedMatCache = new Map();
  function getSharedMat(color, opts = {}) {
    const r = opts.roughness ?? 0.78;
    const m = opts.metalness ?? 0.05;
    const op = opts.opacity ?? 1;
    const em = opts.emissive || '';
    const emI = opts.emissiveIntensity ?? 0;
    const flat = opts.flatShading ? 1 : 0;
    const key = `${color}|${r}|${m}|${op}|${em}|${emI}|${flat}`;
    let mat = sharedMatCache.get(key);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color,
        roughness: r,
        metalness: m,
        transparent: op < 1,
        opacity: op,
        emissive: em ? new THREE.Color(em) : new THREE.Color(0x000000),
        emissiveIntensity: emI,
        flatShading: Boolean(flat),
      });
      sharedMatCache.set(key, mat);
    }
    return mat;
  }

  const boxGeoCache = new Map();
  function getFastBoxGeo(w, h, d, radius = 0.03) {
    const maxDim = Math.max(w, h, d);
    // Low-poly 12-triangle BoxGeometry for small objects; 1-segment RoundedBoxGeometry only for larger furniture
    const useRounded = Boolean(RoundedBoxGeometry && maxDim >= 0.68 && radius > 0.008);
    const key = useRounded ? `R:${w},${h},${d},${radius}` : `B:${w},${h},${d}`;
    let geo = boxGeoCache.get(key);
    if (!geo) {
      if (useRounded) {
        const rr = Math.min(radius, w / 2 - 0.002, h / 2 - 0.002, d / 2 - 0.002);
        geo = new RoundedBoxGeometry(w, h, d, 1, Math.max(0.002, rr));
      } else {
        geo = new THREE.BoxGeometry(w, h, d);
      }
      boxGeoCache.set(key, geo);
    }
    return geo;
  }

  function addBox(parent, size, pos, color, opts = {}) {
    const mat = opts.uniqueMat
      ? new THREE.MeshStandardMaterial({
          color,
          roughness: opts.roughness ?? 0.78,
          metalness: opts.metalness ?? 0.05,
          transparent: (opts.opacity ?? 1) < 1,
          opacity: opts.opacity ?? 1,
          emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(0x000000),
          emissiveIntensity: opts.emissiveIntensity ?? 0,
        })
      : getSharedMat(color, opts);
    const maxDim = Math.max(size[0], size[1], size[2]);
    const mesh = new THREE.Mesh(getFastBoxGeo(size[0], size[1], size[2], opts.radius ?? 0.03), mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    // Cast shadow ONLY on large structural/furniture objects (>= 0.72m)
    mesh.castShadow = opts.shadow === true || (opts.shadow !== false && maxDim >= 0.72);
    mesh.receiveShadow = opts.receiveShadow !== false && maxDim >= 0.42;
    parent.add(mesh);
    return mesh;
  }

  function makeCanvasTexture(w, h, drawFn, repeat) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    drawFn(c.getContext('2d'), w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat[0], repeat[1]);
    }
    return tex;
  }

  function makeTextures() {
    const wood = makeCanvasTexture(256, 256, (g, w, h) => {
      g.fillStyle = '#c99866';
      g.fillRect(0, 0, w, h);
      const shades = ['#c99866', '#be8b59', '#cfa06e', '#b78350'];
      const rw = w / 4, rh = h / 4;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          g.fillStyle = shades[(r * 3 + c) % 4];
          g.fillRect(c * rw, r * rh, rw - 2, rh - 2);
        }
      }
    }, [5, 3]);

    const tile = makeCanvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = '#eef4f6';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d3e1e6';
      g.lineWidth = 3;
      g.strokeRect(0, 0, w / 2, h / 2);
      g.strokeRect(w / 2, h / 2, w / 2, h / 2);
    }, [4, 4]);

    const rug = (hex, borderHex) => makeCanvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = hex;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = borderHex;
      g.lineWidth = 10;
      g.strokeRect(10, 10, w - 20, h - 20);
    });

    const grass = makeCanvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = '#5f9452';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 55; i++) {
        g.fillStyle = i % 2 ? '#548748' : '#699f5b';
        g.fillRect((i * 37) % w, (i * 53) % h, 5, 5);
      }
    }, [16, 12]);

    const stone = makeCanvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = '#d1ccc1';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#b9b2a5';
      g.lineWidth = 2;
      g.strokeRect(2, 2, w / 2 - 4, h / 2 - 4);
      g.strokeRect(w / 2 + 2, 2, w / 2 - 4, h / 2 - 4);
      g.strokeRect(2, h / 2 + 2, w - 4, h / 2 - 4);
    }, [12, 2]);

    const briefBoard = makeCanvasTexture(320, 180, (g, w, h) => {
      g.fillStyle = '#0E1A38';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#057A7C';
      g.fillRect(18, 18, w - 36, 30);
      g.fillStyle = '#FFFFFF';
      g.font = 'bold 13px Poppins, sans-serif';
      g.fillText('BRIEFING /sogtm-orchestrator', 26, 38);
      g.fillStyle = '#5CE1E6';
      g.font = 'bold 12px Poppins, sans-serif';
      g.fillText('1. VO  2. Style  3. Storyboard  4. QC', 24, 72);
      g.fillStyle = '#6E8198';
      g.fillRect(24, 92, 260, 10);
      g.fillRect(24, 114, 210, 10);
      g.fillStyle = '#2EB3C0';
      g.fillRect(24, 138, 148, 14);
    });

    const screenCache = new Map();
    const monitorScreen = (accent = '#2796A3') => {
      if (screenCache.has(accent)) return screenCache.get(accent);
      const t = makeCanvasTexture(192, 108, (g, w, h) => {
        g.fillStyle = '#081126';
        g.fillRect(0, 0, w, h);
        g.fillStyle = accent;
        g.fillRect(12, 14, 72, 10);
        g.fillStyle = '#6E8198';
        g.fillRect(12, 34, 116, 6);
        g.fillRect(12, 48, 92, 6);
        g.fillStyle = accent;
        g.fillRect(12, 64, 54, 28);
        g.fillStyle = '#15254E';
        g.fillRect(76, 64, 102, 28);
      });
      screenCache.set(accent, t);
      return t;
    };

    return { wood, tile, rug, grass, stone, briefBoard, monitorScreen };
  }

  function drawLiveTvVideoFrame(g, w, h, tSec) {
    if (!g) return;
    const cycle = tSec % 24;
    const sceneIdx = Math.floor(cycle / 8);
    const lt = cycle % 8;
    g.clearRect(0, 0, w, h);

    if (sceneIdx === 0) {
      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#081126');
      sky.addColorStop(1, '#15254E');
      g.fillStyle = sky;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#057A7C';
      g.fillRect(0, h - 48, w, 48);
      const bob = Math.sin(tSec * 3.6) * 2.5;
      g.fillStyle = '#2796A3';
      g.beginPath(); g.roundRect(40, 82 + bob, 42, 60, 10); g.fill();
      g.fillStyle = '#f0c59c';
      g.beginPath(); g.arc(61, 66 + bob, 16, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#FDFEFE';
      g.beginPath(); g.roundRect(118, 34, 232, 112, 10); g.fill();
      g.fillStyle = '#15254E';
      g.font = 'bold 12px Poppins, sans-serif';
      g.fillText('MODUL CORP-U · 60 FPS SILK', 134, 56);
      [0.5, 0.78, 0.94, 0.7].forEach((bv, bi) => {
        const animH = 52 * bv * (0.76 + 0.24 * Math.sin(tSec * 2.4 + bi));
        g.fillStyle = bi === 2 ? '#2EB3C0' : '#057A7C';
        g.beginPath(); g.roundRect(142 + bi * 46, 132 - animH, 28, animH, 4); g.fill();
      });
      g.fillStyle = 'rgba(5, 122, 124, 0.85)';
      g.beginPath(); g.roundRect(54, h - 38, w - 108, 22, 8); g.fill();
      g.fillStyle = '#FDFEFE';
      g.font = '600 10.5px Poppins, sans-serif';
      g.textAlign = 'center';
      g.fillText('strategi kolaborasi & retensi pelanggan', w / 2, h - 23);
      g.textAlign = 'left';
    } else if (sceneIdx === 1) {
      const mist = g.createLinearGradient(0, 0, w, h);
      mist.addColorStop(0, '#EBF3F5');
      mist.addColorStop(0.5, '#F3F8FA');
      mist.addColorStop(1, '#E5EEF6');
      g.fillStyle = mist;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#057A7C';
      g.font = 'bold 30px Poppins, sans-serif';
      const revW = Math.min(260, Math.max(24, (lt / 3.5) * 260));
      g.save();
      g.beginPath(); g.rect(68, 66, revW, 68); g.clip();
      g.fillText('SoGTM Studio', 72, 112);
      g.restore();
      const caretX = 72 + Math.min(218, revW);
      g.fillStyle = '#15254E';
      g.fillRect(caretX + 8, 78, 3, 42);
    } else {
      g.fillStyle = '#0E1A38';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#5CE1E6';
      g.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const r = 22 + i * 18 + ((tSec * 14) % 18);
        g.beginPath(); g.arc(w / 2, h / 2, r, 0, Math.PI * 2); g.stroke();
      }
      g.fillStyle = '#FDFEFE';
      g.font = 'bold 12px Poppins, sans-serif';
      g.textAlign = 'center';
      g.fillText('WOVEN SFX · -14.0 LUFS MASTER', w / 2, h - 24);
      g.textAlign = 'left';
    }

    g.fillStyle = 'rgba(5, 122, 124, 0.92)';
    g.beginPath(); g.roundRect(10, 10, 86, 18, 4); g.fill();
    g.fillStyle = '#FDFEFE';
    g.font = 'bold 9.5px Poppins, sans-serif';
    g.fillText('▶ PREVIEW TV', 16, 22);
    g.fillStyle = 'rgba(8, 17, 38, 0.55)';
    g.fillRect(10, h - 7, w - 20, 3.5);
    g.fillStyle = '#5CE1E6';
    g.fillRect(10, h - 7, (w - 20) * (lt / 8), 3.5);
  }

  function buildWorkDesk(parent, x, z, accent, makeScreenFn) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    addBox(g, [1.75, 0.07, 0.88], [0, 0.74, 0], '#d9c3a0', { roughness: 0.6, shadow: true });
    addBox(g, [0.06, 0.72, 0.78], [-0.81, 0.37, 0], '#ece7de', { shadow: true });
    addBox(g, [0.06, 0.72, 0.78], [0.81, 0.37, 0], '#ece7de', { shadow: true });
    addBox(g, [0.84, 0.5, 0.05], [0, 1.12, 0.2], '#1c2026', { roughness: 0.38, shadow: false });

    const scrTex = makeScreenFn(accent);
    const scrMat = new THREE.MeshStandardMaterial({
      map: scrTex, emissive: new THREE.Color(accent), emissiveMap: scrTex, emissiveIntensity: 0.68, roughness: 0.25,
    });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.42), scrMat);
    scr.position.set(0, 1.12, 0.172);
    scr.rotation.y = Math.PI;
    g.add(scr);

    const miniMat = new THREE.MeshStandardMaterial({
      map: scrTex, emissive: new THREE.Color(accent), emissiveMap: scrTex, emissiveIntensity: 0.72, roughness: 0.25,
    });
    deskSideGlowMats.push(miniMat);
    addBox(g, [0.38, 0.24, 0.03], [0.56, 0.9, 0.06], '#1c2026', { roughness: 0.35, rot: [0, -0.45, 0], shadow: false });
    const miniScr = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.2), miniMat);
    miniScr.position.set(0.55, 0.9, 0.078);
    miniScr.rotation.y = -0.45;
    g.add(miniScr);

    addBox(g, [0.07, 0.22, 0.07], [0, 0.88, 0.22], '#262b33', { shadow: false });
    addBox(g, [0.28, 0.02, 0.17], [0, 0.785, 0.24], '#262b33', { shadow: false });
    addBox(g, [0.5, 0.024, 0.16], [0, 0.79, -0.16], '#363d45', { shadow: false });

    const ch = new THREE.Group();
    ch.position.set(0, 0, -0.74);
    addBox(ch, [0.48, 0.08, 0.46], [0, 0.48, 0], '#15254E', { roughness: 0.85, shadow: false });
    addBox(ch, [0.46, 0.54, 0.07], [0, 0.81, -0.2], '#15254E', { roughness: 0.85, shadow: false });
    addBox(ch, [0.06, 0.42, 0.06], [0, 0.25, 0], '#8b9297', { metalness: 0.6, shadow: false });
    addBox(ch, [0.42, 0.04, 0.42], [0, 0.04, 0], '#262b33', { shadow: false });
    g.add(ch);
    parent.add(g);
  }

  function buildExecutiveSuiteDesk(parent, x, z, makeScreenFn) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    addBox(g, [2.12, 0.08, 0.96], [0, 0.75, 0], '#6f3e26', { roughness: 0.42, shadow: true });
    addBox(g, [1.96, 0.68, 0.82], [0, 0.36, 0], '#15254E', { roughness: 0.6, shadow: true });
    addBox(g, [2.14, 0.03, 0.98], [0, 0.79, 0], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.25, shadow: false });

    for (const [mx, rotY, accent] of [[-0.44, 0.22, '#5CE1E6'], [0.44, -0.22, '#F59E0B']]) {
      const mGrp = new THREE.Group();
      mGrp.position.set(mx, 0.98, 0.2);
      mGrp.rotation.y = rotY;
      addBox(mGrp, [0.74, 0.38, 0.04], [0, 0, 0], '#0E1A38', { roughness: 0.35, shadow: false });
      const texFront = makeScreenFn(accent);
      const scrF = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 0.32),
        new THREE.MeshStandardMaterial({ map: texFront, emissive: new THREE.Color(accent), emissiveMap: texFront, emissiveIntensity: 0.75 })
      );
      scrF.position.set(0, 0, -0.023);
      scrF.rotation.y = Math.PI;
      mGrp.add(scrF);
      addBox(mGrp, [0.16, 0.06, 0.01], [0, 0.02, 0.023], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.4, shadow: false });
      g.add(mGrp);
    }

    const sideTex = makeScreenFn('#5CE1E6');
    const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, emissive: '#5CE1E6', emissiveMap: sideTex, emissiveIntensity: 0.8 });
    deskSideGlowMats.push(sideMat);
    addBox(g, [0.42, 0.25, 0.03], [0.82, 0.94, 0.02], '#0E1A38', { rot: [0, -0.5, 0], shadow: false });
    const sidePlane = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.2), sideMat);
    sidePlane.position.set(0.81, 0.94, 0.04);
    sidePlane.rotation.y = -0.5;
    g.add(sidePlane);

    addBox(g, [0.5, 0.08, 0.04], [0, 0.84, 0.41], '#FBBF24', { emissive: '#D97706', emissiveIntensity: 0.28, shadow: false });

    const ch = new THREE.Group();
    ch.position.set(0, 0, -0.76);
    addBox(ch, [0.54, 0.09, 0.5], [0, 0.49, 0], '#0E1A38', { roughness: 0.75, shadow: false });
    addBox(ch, [0.5, 0.64, 0.08], [0, 0.85, -0.22], '#15254E', { roughness: 0.75, shadow: false });
    addBox(ch, [0.34, 0.13, 0.07], [0, 1.22, -0.22], '#FBBF24', { roughness: 0.4, shadow: false });
    addBox(ch, [0.07, 0.42, 0.07], [0, 0.25, 0], '#94a3b8', { metalness: 0.6, shadow: false });
    addBox(ch, [0.44, 0.04, 0.44], [0, 0.04, 0], '#0E1A38', { shadow: false });
    g.add(ch);
    parent.add(g);
  }

  function buildKitchenCounterProps(parent, centerX, counterY, centerZ) {
    const g = new THREE.Group();
    g.position.set(centerX, counterY, centerZ);
    addBox(g, [0.22, 0.28, 0.22], [-0.95, 0.14, -0.04], '#15254E', { metalness: 0.35, shadow: false });
    addBox(g, [0.16, 0.16, 0.16], [-0.95, 0.36, -0.04], '#3b2314', { opacity: 0.86, shadow: false });
    addBox(g, [0.68, 0.03, 0.36], [-0.38, 0.015, -0.04], '#a47148', { shadow: false });
    for (const [mx, mz, col] of [[-0.58, -0.1, '#ffffff'], [-0.44, -0.1, '#2796A3'], [-0.3, -0.1, '#F59E0B'], [-0.16, -0.1, '#15254E']]) {
      addBox(g, [0.09, 0.1, 0.09], [mx, 0.08, mz], col, { roughness: 0.25, shadow: false });
    }
    addBox(g, [0.16, 0.22, 0.16], [0.14, 0.11, -0.06], '#cbd5e1', { metalness: 0.7, roughness: 0.24, shadow: false });
    addBox(g, [0.56, 0.34, 0.38], [0.58, 0.17, 0.06], '#1f2937', { metalness: 0.35, shadow: false });
    addBox(g, [0.36, 0.22, 0.02], [0.52, 0.18, -0.135], '#fb923c', { emissive: '#f97316', emissiveIntensity: 0.45, shadow: false });
    addBox(g, [0.14, 0.18, 0.14], [1.02, 0.09, 0.05], '#2796A3', { shadow: false });
    addBox(g, [0.58, 0.02, 0.44], [1.46, 0.008, -0.02], '#94a3b8', { metalness: 0.7, shadow: false });
    addBox(g, [2.6, 0.05, 0.3], [-0.1, 0.82, 0.22], '#6f3e26', { shadow: false });
    for (let i = 0; i < 4; i++) {
      addBox(g, [0.09, 0.1, 0.09], [-1.0 + i * 0.24, 0.895, 0.22], ['#ffffff', '#5CE1E6', '#FBBF24', '#ffffff'][i], { shadow: false });
    }
    parent.add(g);
  }

  function buildPantryLongTable(parent, x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    addBox(g, [2.75, 0.07, 0.88], [0, 0.74, 0], '#d9c3a0', { roughness: 0.52, shadow: true });
    for (const lx of [-1.15, 1.15]) {
      addBox(g, [0.09, 0.72, 0.68], [lx, 0.36, 0], '#15254E', { shadow: true });
    }
    addBox(g, [0.14, 0.19, 0.14], [-0.25, 0.87, 0], '#3b2314', { opacity: 0.84, shadow: false });
    addBox(g, [0.38, 0.025, 0.26], [0.35, 0.788, 0.02], '#f8fafc', { shadow: false });
    for (const [mx, mz, col] of [[-0.95, -0.2, '#ffffff'], [-0.6, 0.2, '#2796A3'], [0.85, -0.2, '#FBBF24'], [1.05, 0.2, '#ffffff']]) {
      addBox(g, [0.085, 0.095, 0.085], [mx, 0.822, mz], col, { roughness: 0.25, shadow: false });
    }
    for (const bz of [-0.83, 0.83]) {
      addBox(g, [2.56, 0.07, 0.44], [0, 0.45, bz], '#2796A3', { roughness: 0.78, shadow: true });
      addBox(g, [2.48, 0.04, 0.4], [0, 0.39, bz], '#15254E', { shadow: false });
      for (const lx of [-1.05, 0, 1.05]) {
        addBox(g, [0.08, 0.38, 0.34], [lx, 0.19, bz], '#15254E', { shadow: false });
      }
    }
    parent.add(g);
  }

  function buildEspressoMachine(staticParent, dynParent, x, y, z) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    addBox(g, [0.58, 0.44, 0.4], [0, 0.22, 0], '#15254E', { metalness: 0.45, roughness: 0.35, shadow: false });
    addBox(g, [0.54, 0.09, 0.44], [0, 0.045, 0.01], '#94a3b8', { metalness: 0.6, roughness: 0.25, shadow: false });
    addBox(g, [0.52, 0.07, 0.36], [0, 0.46, 0], '#cbd5e1', { metalness: 0.55, roughness: 0.28, shadow: false });
    for (const px of [-0.13, 0.13]) {
      addBox(g, [0.11, 0.08, 0.09], [px, 0.28, -0.22], '#cbd5e1', { metalness: 0.7, shadow: false });
      addBox(g, [0.09, 0.09, 0.09], [px, 0.135, -0.22], '#ffffff', { roughness: 0.2, shadow: false });
      for (let s = 0; s < 2; s++) {
        const sm = new THREE.MeshBasicMaterial({ color: '#f8fafc', transparent: true, opacity: 0.4 });
        const puff = new THREE.Mesh(getFastBoxGeo(0.055 + s * 0.015, 0.055 + s * 0.015, 0.055 + s * 0.015, 0), sm);
        puff.position.set(x + px, y + 0.23 + s * 0.1, z - 0.22);
        dynParent.add(puff);
        coffeeSteamParticles.push({ mesh: puff, mat: sm, baseX: x + px, baseY: y + 0.22, offset: Math.abs(px) * 4 + s * 0.5 });
      }
    }
    addBox(g, [0.08, 0.03, 0.02], [-0.14, 0.39, -0.205], '#22C55E', { emissive: '#22c55e', emissiveIntensity: 0.95, shadow: false });
    addBox(g, [0.08, 0.03, 0.02], [0.14, 0.39, -0.205], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.85, shadow: false });
    staticParent.add(g);
  }

  function buildSajadah(parent, x, z, isImam = false) {
    const g = new THREE.Group();
    g.position.set(x, 0.016, z);
    addBox(g, [1.05, 0.014, 0.62], [0, 0, 0], isImam ? '#15254E' : '#057A7C', { roughness: 0.95, shadow: false, receiveShadow: true });
    addBox(g, [0.88, 0.016, 0.48], [0, 0.002, 0], isImam ? '#2796A3' : '#128C94', { roughness: 0.95, shadow: false });
    addBox(g, [0.16, 0.018, 0.36], [-0.36, 0.004, 0], '#FBBF24', { roughness: 0.6, shadow: false });
    parent.add(g);
  }

  function buildPlant(parent, x, z, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    addBox(g, [0.38, 0.42, 0.38], [0, 0.21, 0], '#b4653a', { roughness: 0.85, shadow: true });
    const leafMat = getSharedMat('#4f8d4a', { roughness: 0.85, flatShading: true });
    for (const [lx, ly, lz, r] of [[0, 0.72, 0, 0.28], [0.13, 0.9, 0.05, 0.2], [-0.12, 0.86, -0.05, 0.21]]) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), leafMat);
      m.position.set(lx, ly, lz);
      m.castShadow = true;
      g.add(m);
    }
    parent.add(g);
  }

  function buildTree(parent, x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    addBox(g, [0.28, 1.3, 0.28], [0, 0.65, 0], '#6b4932', { shadow: true });
    const foliageMat = getSharedMat('#417d3e', { roughness: 0.9, flatShading: true });
    for (const [lx, ly, lz, r] of [[0, 1.85, 0, 0.88], [-0.35, 1.5, 0.2, 0.58], [0.35, 1.55, -0.2, 0.56]]) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), foliageMat);
      m.position.set(lx, ly, lz);
      m.castShadow = true;
      g.add(m);
    }
    parent.add(g);
  }

  // Shared limb geometries across all 8 agents
  let sharedLegGeo = null;
  let sharedArmGeo = null;
  let sharedSigRingGeo = null;

  function createAgent3D(meta, startPos, dynParent) {
    if (!sharedLegGeo) {
      sharedLegGeo = new THREE.BoxGeometry(0.15, 0.58, 0.17).translate(0, -0.29, 0);
      sharedArmGeo = new THREE.BoxGeometry(0.11, 0.48, 0.12).translate(0, -0.24, 0);
      sharedSigRingGeo = new THREE.RingGeometry(0.32, 0.46, 24);
    }

    const root = new THREE.Group();
    root.position.set(startPos[0], startPos[1], startPos[2]);
    const body = new THREE.Group();
    root.add(body);

    const pantsMat = getSharedMat('#0E1A38', { roughness: 0.85 });
    const shirtMat = getSharedMat(meta.color, { roughness: 0.78 });
    const skinMat = getSharedMat('#f0c59c', { roughness: 0.72 });
    const hairMat = getSharedMat('#182032', { roughness: 0.88 });

    const leftLeg = new THREE.Mesh(sharedLegGeo, pantsMat);
    leftLeg.position.set(-0.095, 0.6, 0);
    leftLeg.castShadow = true;
    const rightLeg = new THREE.Mesh(sharedLegGeo, pantsMat);
    rightLeg.position.set(0.095, 0.6, 0);
    rightLeg.castShadow = true;
    body.add(leftLeg, rightLeg);

    const torso = addBox(body, [0.44, 0.54, 0.27], [0, 0.91, 0], meta.color, { shadow: true });
    void torso;
    const leftArm = new THREE.Mesh(sharedArmGeo, shirtMat);
    leftArm.position.set(-0.29, 1.12, 0);
    leftArm.castShadow = true;
    const rightArm = new THREE.Mesh(sharedArmGeo, shirtMat);
    rightArm.position.set(0.29, 1.12, 0);
    rightArm.castShadow = true;
    body.add(leftArm, rightArm);

    const head = new THREE.Group();
    head.position.set(0, 1.43, 0);
    const headMesh = new THREE.Mesh(getFastBoxGeo(0.36, 0.36, 0.34, 0.04), skinMat);
    headMesh.castShadow = true;
    head.add(headMesh);
    const hairTop = new THREE.Mesh(getFastBoxGeo(0.39, 0.11, 0.37, 0.02), hairMat);
    hairTop.position.set(0, 0.2, -0.02);
    head.add(hairTop);
    const hairBack = new THREE.Mesh(getFastBoxGeo(0.39, 0.26, 0.06, 0.02), hairMat);
    hairBack.position.set(0, 0.08, -0.17);
    head.add(hairBack);
    addBox(head, [0.055, 0.065, 0.01], [-0.075, 0.02, 0.172], '#081126', { shadow: false });
    addBox(head, [0.055, 0.065, 0.01], [0.075, 0.02, 0.172], '#081126', { shadow: false });
    addBox(head, [0.1, 0.022, 0.01], [0, -0.09, 0.172], '#9a5a44', { shadow: false });

    if (meta.id === 'orchestrator') {
      const crownMat = getSharedMat('#FBBF24', { emissive: '#D97706', emissiveIntensity: 0.45, metalness: 0.65, roughness: 0.28 });
      const band = new THREE.Mesh(getFastBoxGeo(0.32, 0.06, 0.28, 0.01), crownMat);
      band.position.set(0, 0.28, 0);
      head.add(band);
      for (const px of [-0.095, 0, 0.095]) {
        const peak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 4), crownMat);
        peak.position.set(px, 0.35, 0.03);
        head.add(peak);
      }
      addBox(body, [0.11, 0.11, 0.02], [0, 1.02, 0.142], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.3, shadow: false });
    }
    body.add(head);

    // 3D Signal Ring (`sigRing` / Halo) for active work & handoff waves
    const sigRingMat = new THREE.MeshBasicMaterial({
      color: meta.id === 'orchestrator' ? '#FBBF24' : '#5CE1E6',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const sigRing = new THREE.Mesh(sharedSigRingGeo, sigRingMat);
    sigRing.rotation.x = -Math.PI / 2;
    sigRing.position.set(0, 0.035, 0);
    root.add(sigRing);

    const anchor = new THREE.Object3D();
    anchor.position.set(0, 1.98, 0);
    body.add(anchor);

    const mugProp = new THREE.Group();
    mugProp.position.set(0, -0.45, 0.1);
    addBox(mugProp, [0.1, 0.11, 0.1], [0, 0, 0], '#ffffff', { roughness: 0.25, shadow: false });
    addBox(mugProp, [0.08, 0.02, 0.08], [0, 0.048, 0], '#4a2c18', { roughness: 0.4, shadow: false });
    mugProp.visible = false;
    rightArm.add(mugProp);

    const bookProp = new THREE.Group();
    bookProp.position.set(0, 1.02, 0.32);
    addBox(bookProp, [0.34, 0.03, 0.24], [0, 0, 0], '#2796A3', { shadow: false });
    addBox(bookProp, [0.3, 0.035, 0.21], [0, 0.008, 0], '#f8fafc', { shadow: false });
    addBox(bookProp, [0.02, 0.04, 0.22], [0, 0.01, 0], '#15254E', { shadow: false });
    bookProp.visible = false;
    body.add(bookProp);

    dynParent.add(root);

    // Cached DOM references (0 querySelector in 60Hz loop!)
    const el = document.createElement('div');
    el.className = 'agent-anchor';
    const bubble = document.createElement('div');
    bubble.className = 'agent-bubble';
    bubble.textContent = 'Standby';
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `agent-chip ${meta.badgeTheme}`;
    const chipState = document.createElement('span');
    chipState.className = 'chip-state';
    chipState.textContent = 'Standby';
    const chipName = document.createElement('span');
    chipName.className = 'chip-name';
    chipName.textContent = meta.name;
    chip.append(chipState, chipName);
    el.append(bubble, chip);

    chip.addEventListener('click', () => {
      selectedAgentId = selectedAgentId === meta.id ? '' : meta.id;
      if (latestState) renderRoleCollabCard(latestState);
      requestSingle3DRender();
    });
    labelsLayer?.appendChild(el);

    const rec = {
      id: meta.id,
      name: meta.name,
      root, body, head, leftLeg, rightLeg, leftArm, rightArm, anchor, mugProp, bookProp,
      sigRing, sigRingMat,
      waypoints: [],
      targetPos: new THREE.Vector3(startPos[0], startPos[1], startPos[2]),
      facing: 0,
      seated: false,
      pose: 'work',
      posePhase: Math.random() * Math.PI * 2,
      state: 'Standby',
      bubbleText: meta.task,
      dom: {
        el, chip, chipState, bubble,
        lw: 112, lh: 26,
        lastState: '', lastBubble: '', lastShow: false, lastVis: '', lastModeCls: '',
      },
    };
    agents3d.set(meta.id, rec);
    return rec;
  }

  function init3DScene() {
    if (threeReady || !canvas3d || !viewportEl) return;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas3d, antialias: true, powerPreference: 'high-performance' });
    } catch {
      viewportEl.innerHTML = '<div style="padding:24px;text-align:center;color:var(--sogtm-text-2)">WebGL tidak tersedia. Silakan buka tab ◈ Knowledge Graph, 💰 Biaya, atau 🎬 Live Editor.</div>';
      return;
    }

    currentDpr = Math.min(1.75, window.devicePixelRatio || 1);
    renderer.setPixelRatio(currentDpr);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // Shadow Throttling (Modul 1.1): never auto-rebuild shadow map every frame!
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    scene = new THREE.Scene();
    staticGroup = new THREE.Group();
    dynamicGroup = new THREE.Group();
    scene.add(staticGroup, dynamicGroup);

    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 160);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.09;
    controls.screenSpacePanning = false;
    controls.minDistance = 7;
    controls.maxDistance = 68;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = 1.28;

    controls.addEventListener('start', () => {
      isCameraDragging = true;
      slowDragFrames = 0;
      viewportEl.classList.add('is-dragging-cam');
    });
    controls.addEventListener('end', () => {
      isCameraDragging = false;
      viewportEl.classList.remove('is-dragging-cam');
      renderer.shadowMap.needsUpdate = true;
      if (pendingStateDuringDrag) {
        const st = pendingStateDuringDrag;
        pendingStateDuringDrag = null;
        renderUI(st);
      }
      requestSingle3DRender();
    });
    controls.addEventListener('change', () => {
      if (!animEnabled) requestSingle3DRender();
    });

    // Strictly 3 Lights MAX (Zero PointLight Bloat — Modul 1.1)
    const hemi = new THREE.HemisphereLight('#fff6e5', '#4c6d58', 1.18);
    const dir = new THREE.DirectionalLight('#fff2d9', 2.05);
    dir.position.set(13, 20, 14);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.left = -16;
    dir.shadow.camera.right = 16;
    dir.shadow.camera.top = 16;
    dir.shadow.camera.bottom = -16;
    dir.shadow.bias = -0.0004;
    const amb = new THREE.AmbientLight('#e2f3f7', 0.46);
    scene.add(hemi, dir, amb);
    dayObjects = { hemi, dir, amb };

    const tex = makeTextures();

    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(76, 56), new THREE.MeshStandardMaterial({ map: tex.grass, roughness: 1 }));
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.set(1.2, -0.02, 2);
    lawn.receiveShadow = true;
    staticGroup.add(lawn);

    const walkway = new THREE.Mesh(new THREE.PlaneGeometry(31, 2.4), new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.9 }));
    walkway.rotation.x = -Math.PI / 2;
    walkway.position.set(1.2, -0.005, 8.8);
    walkway.receiveShadow = true;
    staticGroup.add(walkway);

    const floorWood = new THREE.Mesh(new THREE.PlaneGeometry(24.4, 14.2), new THREE.MeshStandardMaterial({ map: tex.wood, roughness: 0.58 }));
    floorWood.rotation.x = -Math.PI / 2;
    floorWood.position.set(1.2, 0.005, 0.3);
    floorWood.receiveShadow = true;
    staticGroup.add(floorWood);

    const addRugPlane = (w, d, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, y, z);
      m.receiveShadow = true;
      staticGroup.add(m);
    };
    addRugPlane(4.0, 5.2, -8.85, 0.012, -4.0, new THREE.MeshStandardMaterial({ map: tex.rug('#EFE6D6', '#057A7C'), roughness: 0.92 }));
    addRugPlane(7.2, 5.6, -2.6,  0.012, -3.15, new THREE.MeshStandardMaterial({ map: tex.rug('#15254E', '#2796A3'), roughness: 0.9 }));
    addRugPlane(3.4, 4.1,  3.5,  0.013, -4.45, new THREE.MeshStandardMaterial({ map: tex.rug('#0E1A38', '#FBBF24'), roughness: 0.88 }));
    addRugPlane(7.3, 4.2,  9.4,  0.012, -4.45, new THREE.MeshStandardMaterial({ map: tex.rug('#15254E', '#5CE1E6'), roughness: 0.9 }));
    addRugPlane(4.5, 4.0,  4.3,  0.012,  3.0,  new THREE.MeshStandardMaterial({ map: tex.rug('#2796A3', '#FDFEFE'), roughness: 0.9 }));
    addRugPlane(5.8, 5.4, 10.3,  0.012,  4.35, new THREE.MeshStandardMaterial({ map: tex.tile, roughness: 0.35 }));

    const wall = (x1, z1, x2, z2, h = 2.45) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const ang = Math.atan2(z2 - z1, x2 - x1);
      const wg = new THREE.Group();
      wg.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
      wg.rotation.y = -ang;
      addBox(wg, [len + 0.24, h, 0.24], [0, h / 2, 0], '#EFE6D6', { roughness: 0.88, shadow: true });
      addBox(wg, [len + 0.26, 0.06, 0.28], [0, h + 0.02, 0], '#15254E', { roughness: 0.7, shadow: false });
      staticGroup.add(wg);
    };
    wall(-11.0, -6.8, 13.4, -6.8, 2.45);
    wall(-11.0, -6.8, -11.0, 7.4, 2.45);
    wall(13.4, -6.8, 13.4, 7.4, 0.5);
    wall(-11.0, 7.4, -1.8, 7.4, 0.48);
    wall(1.8, 7.4, 13.4, 7.4, 0.48);
    wall(-6.75, -6.8, -6.75, -2.6, 1.45);

    // Executive Producer Glass Partition
    wall(1.55, -6.8, 1.55, -2.15, 0.78);
    addBox(staticGroup, [0.05, 1.42, 4.55], [1.55, 1.48, -4.48], '#cfe8ee', { opacity: 0.24, shadow: false });
    wall(5.45, -6.8, 5.45, -2.15, 0.78);
    addBox(staticGroup, [0.05, 1.42, 4.55], [5.45, 1.48, -4.48], '#cfe8ee', { opacity: 0.24, shadow: false });
    wall(1.55, -2.15, 2.55, -2.15, 0.78);
    wall(3.85, -2.15, 5.45, -2.15, 0.78);
    addBox(staticGroup, [0.98, 1.42, 0.05], [2.05, 1.48, -2.15], '#cfe8ee', { opacity: 0.24, shadow: false });
    addBox(staticGroup, [1.56, 1.42, 0.05], [4.65, 1.48, -2.15], '#cfe8ee', { opacity: 0.24, shadow: false });
    addBox(staticGroup, [1.4, 0.22, 0.08], [3.2, 2.15, -2.15], '#15254E', { shadow: false });
    addBox(staticGroup, [1.32, 0.04, 0.09], [3.2, 2.05, -2.15], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.35, shadow: false });

    // Windows
    for (const wx of [-5.2, 0.2, 3.5]) {
      addBox(staticGroup, [1.55, 1.15, 0.1], [wx, 1.48, -6.66], '#15254E', { shadow: false });
      const wMat = new THREE.MeshStandardMaterial({ color: '#9fd3ea', emissive: '#6fb6d6', emissiveIntensity: 0.35, roughness: 0.1 });
      windowMaterials.push(wMat);
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), wMat);
      pane.position.set(wx, 1.48, -6.6);
      staticGroup.add(pane);
    }

    // Centerpiece Brand Logo Sign Plaque on Back Wall (Aturan 0)
    addBox(staticGroup, [2.6, 1.35, 0.08], [-2.5, 1.52, -6.65], '#15254E', { shadow: false });
    addBox(staticGroup, [2.44, 1.2, 0.05], [-2.5, 1.52, -6.61], '#FDFEFE', { emissive: '#ffffff', emissiveIntensity: 0.18, shadow: false });
    const logoCanvas = document.createElement('canvas');
    logoCanvas.width = 512;
    logoCanvas.height = 310;
    const logoTex = new THREE.CanvasTexture(logoCanvas);
    logoTex.colorSpace = THREE.SRGBColorSpace;
    const drawLogoPlaque = () => {
      const imgEl = document.querySelector('.brand-logo');
      const g = logoCanvas.getContext('2d');
      g.clearRect(0, 0, logoCanvas.width, logoCanvas.height);
      if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
        g.drawImage(imgEl, 24, 24, logoCanvas.width - 48, logoCanvas.height - 48);
        logoTex.needsUpdate = true;
        requestSingle3DRender();
      }
    };
    const headerImg = document.querySelector('.brand-logo');
    if (headerImg) {
      if (headerImg.complete) drawLogoPlaque();
      headerImg.addEventListener('load', drawLogoPlaque);
    }
    const logoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.1),
      new THREE.MeshBasicMaterial({ map: logoTex, transparent: true })
    );
    logoPlane.position.set(-2.5, 1.52, -6.57);
    staticGroup.add(logoPlane);

    // Ceiling Light Bars
    for (const lx of [-8.8, -2.5, 3.5, 9.4]) {
      const lm = new THREE.MeshStandardMaterial({ color: '#e2f4f7', emissive: '#5CE1E6', emissiveIntensity: 0.65 });
      lampGlowMaterials.push(lm);
      const bar = new THREE.Mesh(getFastBoxGeo(1.7, 0.05, 0.18, 0.01), lm);
      bar.position.set(lx, 2.36, -4.3);
      staticGroup.add(bar);
    }

    // Musholla
    addBox(staticGroup, [0.1, 2.1, 1.65], [-10.84, 1.05, -4.1], '#057A7C', { shadow: false });
    addBox(staticGroup, [0.12, 1.85, 1.3], [-10.8, 0.96, -4.1], '#15254E', { shadow: false });
    addBox(staticGroup, [0.14, 0.25, 0.25], [-10.76, 1.65, -4.1], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.5, shadow: false });
    buildSajadah(staticGroup, -9.85, -4.1, true);
    for (const [sx, sz] of [[-8.85, -5.35], [-8.85, -4.5], [-8.85, -3.65], [-8.85, -2.8], [-7.8, -4.95], [-7.8, -4.1], [-7.8, -3.25]]) {
      buildSajadah(staticGroup, sx, sz, false);
    }

    // 6 Specialist Desks
    buildWorkDesk(staticGroup, -5.1, -4.2, '#2796A3', tex.monitorScreen);
    buildWorkDesk(staticGroup, -2.6, -4.2, '#D97706', tex.monitorScreen);
    buildWorkDesk(staticGroup, -0.1, -4.2, '#0284C7', tex.monitorScreen);
    buildWorkDesk(staticGroup, -5.1, -1.1, '#057A7C', tex.monitorScreen);
    buildWorkDesk(staticGroup, -2.6, -1.1, '#2EB3C0', tex.monitorScreen);
    buildWorkDesk(staticGroup, -0.1, -1.1, '#5CE1E6', tex.monitorScreen);

    // Executive Producer Private Suite
    buildExecutiveSuiteDesk(staticGroup, 3.5, -4.05, tex.monitorScreen);
    addBox(staticGroup, [0.42, 0.92, 1.3], [1.92, 0.46, -4.7], '#15254E', { shadow: true });
    addBox(staticGroup, [0.18, 0.24, 0.18], [1.92, 1.04, -4.55], '#FBBF24', { emissive: '#f59e0b', emissiveIntensity: 0.4, shadow: false });
    addBox(staticGroup, [0.22, 0.28, 0.42], [1.92, 1.06, -5.0], '#2796A3', { shadow: false });
    buildPlant(staticGroup, 4.98, -5.95, 0.82);

    leaderRingMat = new THREE.MeshBasicMaterial({ color: '#FBBF24', transparent: true, opacity: 0.72, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.6, 28), leaderRingMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(3.5, 0.019, -4.81);
    staticGroup.add(ring);

    // Briefing Room
    addBox(staticGroup, [3.4, 1.25, 0.08], [9.4, 1.5, -6.64], '#081126', { shadow: false });
    const briefScr = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.12),
      new THREE.MeshStandardMaterial({ map: tex.briefBoard, emissive: '#ffffff', emissiveMap: tex.briefBoard, emissiveIntensity: 0.45 })
    );
    briefScr.position.set(9.4, 1.5, -6.58);
    staticGroup.add(briefScr);
    addBox(staticGroup, [3.8, 0.08, 1.32], [9.4, 0.74, -4.25], '#d9c3a0', { roughness: 0.55, shadow: true });
    addBox(staticGroup, [0.16, 0.72, 0.7], [8.05, 0.36, -4.25], '#15254E', { shadow: true });
    addBox(staticGroup, [0.16, 0.72, 0.7], [10.75, 0.36, -4.25], '#15254E', { shadow: true });
    for (const cx of [8.15, 9.4, 10.65]) {
      addBox(staticGroup, [0.46, 0.08, 0.44], [cx, 0.46, -5.25], '#2796A3', { shadow: false });
      addBox(staticGroup, [0.46, 0.08, 0.44], [cx, 0.46, -3.25], '#2796A3', { shadow: false });
    }
    addBox(staticGroup, [0.46, 0.08, 0.44], [11.85, 0.46, -4.25], '#15254E', { shadow: false });

    // Second Brain Bookshelf & West Lounge
    const shelf = new THREE.Group();
    shelf.position.set(-10.55, 0, 0.7);
    shelf.rotation.y = Math.PI / 2;
    addBox(shelf, [1.5, 1.9, 0.38], [0, 0.95, 0], '#6b4a32', { shadow: true });
    const bookColors = ['#2796A3', '#15254E', '#e0a43a', '#057A7C', '#2EB3C0', '#f1f5f9'];
    for (let r = 0; r < 3; r++) {
      for (let b = 0; b < 6; b++) {
        addBox(shelf, [0.15, 0.28, 0.24], [-0.52 + b * 0.2, 0.45 + r * 0.56, 0.06], bookColors[(r * 2 + b) % bookColors.length], { shadow: false });
      }
    }
    staticGroup.add(shelf);
    const readChair = new THREE.Group();
    readChair.position.set(-9.05, 0, 0.85);
    readChair.rotation.y = Math.PI / 3;
    addBox(readChair, [0.78, 0.34, 0.76], [0, 0.25, 0], '#15254E', { shadow: true });
    addBox(readChair, [0.78, 0.5, 0.16], [0, 0.6, -0.3], '#15254E', { shadow: false });
    staticGroup.add(readChair);
    addBox(staticGroup, [2.05, 0.24, 0.96], [-9.45, 0.14, 3.45], '#15254E', { shadow: true });
    addBox(staticGroup, [1.96, 0.14, 0.88], [-9.45, 0.31, 3.45], '#cbd5e1', { roughness: 0.9, shadow: false });
    addBox(staticGroup, [1.3, 0.15, 0.88], [-9.1, 0.32, 3.45], '#2796A3', { roughness: 0.9, shadow: false });
    addBox(staticGroup, [1.8, 0.025, 0.95], [-7.3, 0.016, 4.9], '#057A7C', { roughness: 0.9, shadow: false });
    addBox(staticGroup, [0.95, 0.52, 0.34], [-8.9, 0.26, 5.95], '#262b33', { shadow: true });

    // GPU Server Rack & QC Whiteboard
    const rack = new THREE.Group();
    rack.position.set(-5.0, 0, 2.8);
    addBox(rack, [0.9, 1.75, 0.72], [0, 0.88, 0], '#15254E', { metalness: 0.25, shadow: true });
    for (let i = 0; i < 4; i++) {
      const lMat = new THREE.MeshStandardMaterial({ color: '#2796A3', emissive: '#5CE1E6', emissiveIntensity: 0.9 });
      serverLedMaterials.push(lMat);
      const blade = new THREE.Mesh(getFastBoxGeo(0.76, 0.07, 0.04, 0.01), lMat);
      blade.position.set(0, 0.4 + i * 0.34, 0.36);
      rack.add(blade);
    }
    staticGroup.add(rack);

    const wb = new THREE.Group();
    wb.position.set(-2.7, 0, 3.85);
    wb.rotation.y = Math.PI;
    addBox(wb, [0.05, 1.6, 0.05], [-0.75, 0.8, 0], '#94a3b8', { shadow: false });
    addBox(wb, [0.05, 1.6, 0.05], [0.75, 0.8, 0], '#94a3b8', { shadow: false });
    addBox(wb, [1.56, 0.92, 0.04], [0, 1.22, 0], '#cbd5e1', { shadow: true });
    addBox(wb, [1.46, 0.82, 0.02], [0, 1.22, 0.02], '#fafaf7', { shadow: false });
    addBox(wb, [0.35, 0.16, 0.01], [-0.36, 1.35, 0.035], '#15254E', { shadow: false });
    addBox(wb, [0.35, 0.16, 0.01], [0.18, 1.35, 0.035], '#2796A3', { shadow: false });
    addBox(wb, [0.5, 0.16, 0.01], [-0.08, 1.05, 0.035], '#057A7C', { shadow: false });
    staticGroup.add(wb);

    // Smart TV Lounge & Pantry
    addBox(staticGroup, [2.45, 0.46, 0.56], [4.3, 0.23, 1.15], '#15254E', { shadow: true });
    addBox(staticGroup, [2.48, 1.42, 0.08], [4.3, 1.22, 1.15], '#081126', { shadow: true });
    tvVideoCanvas = document.createElement('canvas');
    tvVideoCanvas.width = 320;
    tvVideoCanvas.height = 180;
    tvVideoCtx = tvVideoCanvas.getContext('2d');
    drawLiveTvVideoFrame(tvVideoCtx, 320, 180, 0);
    tvVideoTex = new THREE.CanvasTexture(tvVideoCanvas);
    tvVideoTex.colorSpace = THREE.SRGBColorSpace;
    const tvScr = new THREE.Mesh(
      new THREE.PlaneGeometry(2.32, 1.28),
      new THREE.MeshStandardMaterial({ map: tvVideoTex, emissive: '#ffffff', emissiveMap: tvVideoTex, emissiveIntensity: 0.55, roughness: 0.2 })
    );
    tvScr.position.set(4.3, 1.22, 1.195);
    staticGroup.add(tvScr);

    const sofa = new THREE.Group();
    sofa.position.set(4.3, 0, 4.12);
    sofa.rotation.y = Math.PI;
    addBox(sofa, [2.45, 0.34, 0.82], [0, 0.25, 0], '#2796A3', { shadow: true });
    addBox(sofa, [2.45, 0.56, 0.18], [0, 0.62, -0.33], '#2796A3', { shadow: true });
    addBox(sofa, [0.18, 0.42, 0.82], [-1.14, 0.46, 0], '#057A7C', { shadow: false });
    addBox(sofa, [0.18, 0.42, 0.82], [1.14, 0.46, 0], '#057A7C', { shadow: false });
    staticGroup.add(sofa);
    addBox(staticGroup, [1.2, 0.06, 0.62], [4.3, 0.35, 2.65], '#8a5a3a', { shadow: true });

    addBox(staticGroup, [3.9, 0.82, 0.72], [10.85, 0.41, 6.22], '#f1f5f9', { shadow: true });
    addBox(staticGroup, [3.96, 0.06, 0.76], [10.85, 0.84, 6.22], '#15254E', { shadow: false });
    buildEspressoMachine(staticGroup, dynamicGroup, 9.35, 0.87, 6.14);
    buildKitchenCounterProps(staticGroup, 10.95, 0.87, 6.22);

    addBox(staticGroup, [0.36, 0.92, 0.36], [12.85, 0.46, 4.9], '#f8fafc', { shadow: true });
    addBox(staticGroup, [0.26, 0.4, 0.26], [12.85, 1.12, 4.9], '#5CE1E6', { opacity: 0.7, shadow: false });
    buildPantryLongTable(staticGroup, 10.1, 3.35);

    buildPlant(staticGroup, -6.2, 5.9, 0.9);
    buildPlant(staticGroup, 2.2, 0.3, 0.85);
    buildPlant(staticGroup, 12.6, -5.8, 0.9);
    buildTree(staticGroup, -13.2, -4.5);
    buildTree(staticGroup, 15.6, -4.2);
    buildTree(staticGroup, -12.4, 9.2);
    buildTree(staticGroup, 14.8, 9.4);

    // Static beam lines go into staticGroup; moving coordination orbs go into dynamicGroup!
    const orbGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const leaderOrigin = new THREE.Vector3(3.5, 1.15, -4.15);
    for (const meta of DEFAULT_CREW) {
      if (meta.id === 'orchestrator') continue;
      const ws = WORK_STATIONS[meta.id];
      if (!ws) continue;
      const isQc = meta.id === 'qc';
      const targetPt = new THREE.Vector3(ws.pos[0], ws.seated ? 1.15 : 1.25, ws.pos[2]);
      const midPt = leaderOrigin.clone().lerp(targetPt, 0.5);
      midPt.y += isQc ? 1.05 : 0.65;
      const curve = new THREE.QuadraticBezierCurve3(leaderOrigin.clone(), midPt, targetPt);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(18));
      const lineMat = new THREE.LineBasicMaterial({ color: isQc ? '#FBBF24' : '#5CE1E6', transparent: true, opacity: isQc ? 0.42 : 0.14 });
      staticGroup.add(new THREE.Line(geo, lineMat));
      const orbMat = new THREE.MeshBasicMaterial({ color: isQc ? '#FBBF24' : '#5CE1E6', transparent: true, opacity: 0.0 });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      dynamicGroup.add(orb);
      commandBeams.push({ targetId: meta.id, isQc, curve, lineMat, orb, orbMat, phaseOffset: Math.random() });
    }

    const peerLinks = [
      ['intake', 'storyboard'],
      ['storyboard', 'animator'],
      ['talkinghead', 'animator'],
      ['animator', 'sound'],
      ['sound', 'caption'],
      ['caption', 'qc'],
    ];
    for (const [fromId, toId] of peerLinks) {
      const aWs = WORK_STATIONS[fromId], bWs = WORK_STATIONS[toId];
      if (!aWs || !bWs) continue;
      const pA = new THREE.Vector3(aWs.pos[0], aWs.seated ? 1.15 : 1.25, aWs.pos[2]);
      const pB = new THREE.Vector3(bWs.pos[0], bWs.seated ? 1.15 : 1.25, bWs.pos[2]);
      const mid = pA.clone().lerp(pB, 0.5);
      mid.y += 0.55;
      const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(16));
      const lineMat = new THREE.LineBasicMaterial({ color: '#2EB3C0', transparent: true, opacity: 0.3 });
      staticGroup.add(new THREE.Line(geo, lineMat));
      const orbMat = new THREE.MeshBasicMaterial({ color: '#5CE1E6', transparent: true, opacity: 0.88 });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      dynamicGroup.add(orb);
      peerBeams.push({ fromId, toId, curve, lineMat, orb, orbMat, phaseOffset: Math.random() });
    }

    // Create all 8 moving agents inside dynamicGroup
    for (const meta of DEFAULT_CREW) {
      const sp = WORK_STATIONS[meta.id] || WORK_STATIONS.orchestrator;
      createAgent3D(meta, sp.pos, dynamicGroup);
    }

    // FREEZE ALL STATIC WORLD MATRICES ONCE (Modul 1.1 — Zero static matrix CPU per frame!)
    scene.updateMatrixWorld(true);
    staticGroup.traverse((obj) => {
      obj.matrixAutoUpdate = false;
      obj.matrixWorldAutoUpdate = false;
    });

    const camTarget = new THREE.Vector3(1.1, 0.5, 0.3);
    const camOffset = new THREE.Vector3(6.4, 15.2, 16.8);
    defaultFrameFn = (focusMode = 'auto') => {
      const w = viewportEl.clientWidth || 430;
      const h = viewportEl.clientHeight || 500;
      const aspect = w / Math.max(h, 1);
      let focus = camTarget.clone();
      let off = camOffset.clone();
      let distFactor = 1.26;
      if (focusMode === 'exec') {
        focus = new THREE.Vector3(3.5, 0.9, -4.35);
        off = new THREE.Vector3(2.8, 6.2, 7.6);
        distFactor = 1.0;
      } else if (focusMode === 'pantry') {
        focus = new THREE.Vector3(7.9, 0.85, 3.85);
        off = new THREE.Vector3(4.2, 7.6, 8.8);
        distFactor = 1.02;
      } else if (focusMode === 'briefing') {
        focus = new THREE.Vector3(9.4, 0.8, -4.25);
        off = new THREE.Vector3(3.4, 8.8, 9.6);
        distFactor = 1.05;
      } else if (focusMode === 'shalat') {
        focus = new THREE.Vector3(-8.8, 0.8, -4.1);
        off = new THREE.Vector3(4.2, 8.8, 9.6);
        distFactor = 1.05;
      } else if (aspect < 1) {
        focus.y = 0.85;
      }
      off.setLength(off.length() * Math.max(1, distFactor / aspect));
      controls.enableDamping = false;
      controls.update();
      camera.position.copy(focus).add(off);
      camera.lookAt(focus);
      controls.target.copy(focus);
      controls.update();
      controls.enableDamping = true;
      renderer.shadowMap.needsUpdate = true;
      requestSingle3DRender();
    };

    threeReady = true;
    apply3DTheme();
    resize3D();
    defaultFrameFn();
    measureCachedLabelSizes();
    syncAnimationLoops();
  }

  function measureCachedLabelSizes() {
    const hudTop = document.querySelector('.hud-top');
    if (hudTop) cachedHudTopH = (hudTop.offsetHeight || 42) + 16;
    for (const ag of agents3d.values()) {
      const w = ag.dom.el.offsetWidth;
      const h = ag.dom.el.offsetHeight;
      if (w > 20) ag.dom.lw = w;
      if (h > 12) ag.dom.lh = h;
    }
  }

  function apply3DTheme() {
    if (!threeReady || !dayObjects) return;
    const sky = isLight ? '#DCECF2' : '#081126';
    scene.background = new THREE.Color(sky);
    scene.fog = new THREE.Fog(sky, 78, 165);
    dayObjects.hemi.color.set(isLight ? '#fff6e5' : '#9cc2d8');
    dayObjects.hemi.groundColor.set(isLight ? '#5d7a4c' : '#1b2c36');
    dayObjects.hemi.intensity = isLight ? 1.18 : 0.92;
    dayObjects.dir.color.set(isLight ? '#fff2d9' : '#ffd8ab');
    dayObjects.dir.intensity = isLight ? 2.08 : 1.35;
    dayObjects.amb.intensity = isLight ? 0.44 : 0.48;
    for (const m of windowMaterials) {
      m.color.set(isLight ? '#9fd3ea' : '#1F2855');
      m.emissive.set(isLight ? '#6fb6d6' : '#15254E');
    }
    for (const m of lampGlowMaterials) m.emissiveIntensity = isLight ? 0.35 : 0.95;
    renderer.shadowMap.needsUpdate = true;
    requestSingle3DRender();
  }

  function resize3D() {
    if (!threeReady || !viewportEl) return;
    const w = viewportEl.clientWidth, h = viewportEl.clientHeight;
    if (w < 10 || h < 10) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    measureCachedLabelSizes();
  }

  // Synced Camera Pan Boundary Clamp — Zero Camera Whip! (Modul 1.2)
  function updateControlsSyncedClamp() {
    if (!controls || !camera) return;
    controls.update();
    const clampedX = Math.max(-11.5, Math.min(13.8, controls.target.x));
    const clampedZ = Math.max(-7.5, Math.min(8.2, controls.target.z));
    const dx = clampedX - controls.target.x;
    const dz = clampedZ - controls.target.z;
    if (dx !== 0 || dz !== 0) {
      controls.target.x += dx;
      controls.target.z += dz;
      camera.position.x += dx;
      camera.position.z += dz;
    }
  }

  const projVec = new THREE.Vector3();

  function projectLabelsFast() {
    if (!canvas3d) return;
    const w = canvas3d.clientWidth || 430;
    const h = canvas3d.clientHeight || 500;
    const projected = [];

    for (const ag of agents3d.values()) {
      ag.anchor.getWorldPosition(projVec).project(camera);
      const visible = projVec.z < 1 && Math.abs(projVec.x) <= 1.08 && Math.abs(projVec.y) <= 1.08;
      const visStr = visible ? 'visible' : 'hidden';
      if (ag.dom.lastVis !== visStr) {
        ag.dom.lastVis = visStr;
        ag.dom.el.style.visibility = visStr;
      }
      if (visible) {
        projected.push({
          ag,
          x: ((projVec.x + 1) / 2) * w,
          y: ((1 - projVec.y) / 2) * h,
          depth: projVec.z,
        });
      }
    }

    projected.sort((a, b) => a.depth - b.depth);
    const placed = [];
    for (let i = 0; i < projected.length; i++) {
      const item = projected[i];
      const d = item.ag.dom;
      const lw = d.lw;
      const lh = d.lh;
      const px = Math.min(Math.max(item.x, lw / 2 + 6), Math.max(lw / 2 + 6, w - lw / 2 - 6));
      let bottom = Math.max(lh + cachedHudTopH, Math.min(h - 44, item.y));
      const left = px - lw / 2, right = px + lw / 2;
      for (let g = 0; g < 8; g++) {
        let hit = null;
        for (let k = 0; k < placed.length; k++) {
          const b = placed[k];
          if (left < b.right && right > b.left && bottom - lh < b.bottom && bottom > b.top) {
            hit = b;
            break;
          }
        }
        if (!hit) break;
        const pushUp = hit.top - 4;
        bottom = pushUp - lh >= cachedHudTopH ? pushUp : Math.min(h - 44, hit.bottom + lh + 4);
      }
      placed.push({ left, right, top: bottom - lh, bottom });
      d.el.style.transform = `translate3d(${px.toFixed(1)}px, ${bottom.toFixed(1)}px, 0) translate(-50%, -100%)`;
      if (!isCameraDragging) {
        d.el.style.zIndex = String(Math.round((1 - item.depth) * 1000));
      }
    }
  }

  function requestSingle3DRender() {
    if (!threeReady || activeTab !== 'office' || document.hidden) return;
    if (animEnabled || singleRenderQueued) return;
    singleRenderQueued = true;
    requestAnimationFrame(() => {
      singleRenderQueued = false;
      if (!threeReady || activeTab !== 'office') return;
      updateControlsSyncedClamp();
      projectLabelsFast();
      renderer.render(scene, camera);
    });
  }

  function syncAnimBtnUi() {
    if (!btnAnimToggle) return;
    btnAnimToggle.textContent = animEnabled ? '⏸' : '▶️';
    btnAnimToggle.classList.toggle('active', animEnabled);
    btnAnimToggle.title = animEnabled
      ? 'Jeda Animasi 3D (Saat OFF: 0% CPU/GPU, kamera tetap mulus 60 FPS)'
      : 'Jalankan Animasi Natural 3D';
    if (officeFpsHint) {
      officeFpsHint.textContent = animEnabled
        ? '👑 A* Anti-Tembus · Klik agen untuk pratinjau & chat langsung'
        : '⏸ Animasi Dijeda (0% CPU) · Geser & putar kamera tetap 60 FPS';
    }
  }
  syncAnimBtnUi();

  btnAnimToggle?.addEventListener('click', () => {
    animEnabled = !animEnabled;
    localStorage.setItem('sogtm_office_anim', animEnabled ? 'on' : 'off');
    syncAnimBtnUi();
    syncAnimationLoops();
    if (!animEnabled) requestSingle3DRender();
  });

  btnReloadOffice?.addEventListener('click', async () => {
    btnReloadOffice.style.transform = 'rotate(180deg)';
    setTimeout(() => { if (btnReloadOffice) btnReloadOffice.style.transform = ''; }, 280);
    studioProjectsCache = { ts: 0, items: null };
    snapAgentsNextSync = true;
    await pollState();
    renderer && (renderer.shadowMap.needsUpdate = true);
    requestSingle3DRender();
  });

  btnPan?.addEventListener('click', () => {
    panMode = !panMode;
    btnPan.classList.toggle('active', panMode);
    if (controls) {
      controls.mouseButtons.LEFT = panMode ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
      controls.mouseButtons.RIGHT = panMode ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
      controls.touches.ONE = panMode ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
    }
  });
  btnReset?.addEventListener('click', () => defaultFrameFn(officeSimMode));

  themeBtn?.addEventListener('click', () => {
    isLight = !isLight;
    document.body.classList.toggle('light', isLight);
    localStorage.setItem('sogtm_office_theme', isLight ? 'light' : 'dark');
    syncThemeUi();
    apply3DTheme();
    broadcastThemeToIframes();
    if (activeTab === 'brain') drawBrainFrame(performance.now());
  });

  officeSimSelect?.addEventListener('change', () => {
    officeSimMode = officeSimSelect.value || 'auto';
    snapAgentsNextSync = true;
    if (latestState) syncAgentsFromState(latestState);
    defaultFrameFn(officeSimMode);
  });

  function setAgentTarget(agent, spot, state, bubbleText, snapNow = false) {
    const dest = new THREE.Vector3(spot.pos[0], spot.pos[1], spot.pos[2]);
    if (snapNow) {
      agent.root.position.copy(dest);
      agent.waypoints = [];
      agent.targetPos.copy(dest);
      if (renderer) renderer.shadowMap.needsUpdate = true;
    } else if (agent.targetPos.distanceTo(dest) > 0.22 && !isCameraDragging) {
      agent.waypoints = findPathAStar(agent.root.position, dest);
      agent.targetPos.copy(dest);
    }
    agent.facing = spot.facing;
    agent.seated = Boolean(spot.seated);
    agent.pose = spot.pose || 'work';
    agent.state = state;
    agent.bubbleText = bubbleText;
  }

  let activeOfficeMode = 'work';

  function updateBandungPrayerHud() {
    const pInfo = computeBandungPrayers();
    const pill = document.getElementById('pill-prayer');
    if (pill) {
      pill.classList.toggle('active', Boolean(pInfo.activePrayer));
      pill.textContent = pInfo.activePrayer
        ? `🕌 Waktunya ${pInfo.activePrayer.name} (${pInfo.activePrayer.hhmm} WIB)`
        : `🕌 Bandung: ${pInfo.nextPrayer.name} ${pInfo.nextPrayer.hhmm}`;
      pill.title = `Jadwal Shalat Kota Bandung (${pInfo.nowHHMM} WIB): ` +
        pInfo.prayers.map((x) => `${x.name} ${x.hhmm}`).join(' · ');
    }
    return pInfo;
  }

  // ── Instant Output Preview & Direct Chat / Self-Healing Drawer (Modul 1.3) ─
  function renderRoleCollabCard(s) {
    const card = document.getElementById('role-collab-card');
    if (!card) return;
    if (!selectedAgentId) { card.classList.add('hidden'); return; }
    const crew = s?.studioCrew || DEFAULT_CREW;
    const role = crew.find((c) => c.id === selectedAgentId);
    if (!role) { card.classList.add('hidden'); return; }
    const bus = s?.crewHandoffBus || {};
    const rInfo = bus.roles?.[role.id] || {};
    const slug = bus.projectSlug || s?.projectSlug || 'Studio';

    document.getElementById('rcc-role-name').textContent = role.name;
    document.getElementById('rcc-role-state').textContent = role.active ? 'Working' : (rInfo.status || role.state || 'Active');
    document.getElementById('rcc-model').textContent = `${role.model || 'Orchestrator'} · Proyek: ${slug}`;
    document.getElementById('rcc-metric').textContent = rInfo.metric || role.task || 'Artefak siap diperiksa';

    const prevTxt = document.getElementById('rcc-preview-txt');
    if (prevTxt) {
      if (bus.previewMp4) {
        prevTxt.textContent = `📦 Output Siap: ${bus.previewMp4} (${bus.readinessPct ?? 100}% Ready · Klik Pratinjau :4173)`;
      } else {
        prevTxt.textContent = `📦 Pratinjau Role: ${rInfo.metric || role.task} · Siap dibuka di :4173`;
      }
    }

    const upstreamPeer = (bus.peers || []).find((p) => p.to === role.id);
    const upName = upstreamPeer ? (crew.find((c) => c.id === upstreamPeer.from)?.name || upstreamPeer.from) : 'Executive Producer';
    document.getElementById('rcc-handoff').textContent =
      `📥 Dari ${upName} → 📤 Ke ${role.toRole || rInfo.toRole || 'Executive Producer'}: ${rInfo.handoff || role.task}`;
    card.classList.remove('hidden');
  }

  document.getElementById('rcc-close')?.addEventListener('click', () => {
    selectedAgentId = '';
    document.getElementById('role-collab-card')?.classList.add('hidden');
  });
  document.getElementById('rcc-btn-studio')?.addEventListener('click', () => {
    loadStudioProject(latestState?.projectSlug || activeStudioSlug, { switchToTab: true, ensureOnline: true });
  });
  document.getElementById('rcc-btn-audit')?.addEventListener('click', async () => {
    const slug = latestState?.projectSlug || activeStudioSlug || 'TC002_L3_KB1_LU2';
    await callOffice4173('/__office/crew-audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-SOGTM-Studio': '1' },
      body: JSON.stringify({ slug }),
    }).catch(() => apiGetJson(`/api/crew-audit?slug=${encodeURIComponent(slug)}`).catch(() => null));
    await pollState();
  });

  document.getElementById('rcc-direct-form')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const inp = document.getElementById('rcc-chat-input');
    const sendBtn = document.getElementById('rcc-chat-send');
    const msg = String(inp?.value || '').trim();
    if (!msg) return;
    const crew = latestState?.studioCrew || DEFAULT_CREW;
    const role = crew.find((c) => c.id === selectedAgentId);
    const slug = latestState?.crewHandoffBus?.projectSlug || latestState?.projectSlug || activeStudioSlug || 'Studio';
    const fullPrompt = `[Instruksi Langsung ke ${role?.name || selectedAgentId} · Proyek ${slug}]: ${msg}`;
    const orig = sendBtn ? sendBtn.textContent : 'Kirim ↗';
    if (sendBtn) sendBtn.textContent = '…';
    const ok = await dispatchPromptToHostAgent(fullPrompt);
    if (inp) inp.value = '';
    if (sendBtn) sendBtn.textContent = ok ? '✓ Terkirim' : '📋 Salin';
    if (!ok) { try { await navigator.clipboard.writeText(fullPrompt); } catch {} }
    setTimeout(() => { if (sendBtn) sendBtn.textContent = orig; }, 1800);
  });

  document.getElementById('rcc-btn-run')?.addEventListener('click', async () => {
    const crew = latestState?.studioCrew || DEFAULT_CREW;
    const role = crew.find((c) => c.id === selectedAgentId);
    const bus = latestState?.crewHandoffBus || {};
    const slug = bus.projectSlug || latestState?.projectSlug || 'TC002_L3_KB1_LU2';
    const rInfo = bus.roles?.[selectedAgentId] || {};
    const cmd = `/sogtm-orchestrator-learning-video jalankan peran "${role?.name || selectedAgentId}" pada proyek "${slug}": ${rInfo.handoff || role?.task || 'audit & optimalkan hasil produksi'}`;
    const btn = document.getElementById('rcc-btn-run');
    const orig = btn.textContent;
    btn.textContent = 'Mengirim…';
    const ok = await dispatchPromptToHostAgent(cmd);
    btn.textContent = ok ? '✓ Berjalan!' : '📋 Disalin';
    if (!ok) { try { await navigator.clipboard.writeText(cmd); } catch {} }
    setTimeout(() => { btn.textContent = orig; }, 2000);
  });

  function syncAgentsFromState(s) {
    if (!threeReady) return;
    const pInfo = updateBandungPrayerHud();
    const crew = s.studioCrew || DEFAULT_CREW;
    const bus = s.crewHandoffBus || {};
    const peers = Array.isArray(bus.peers) ? bus.peers : [];
    const activeSpecialists = crew.filter((c) => c.id !== 'orchestrator' && (c.active || c.touched)).map((c) => c.name);
    const isSessionWorking = s.status === 'working';

    if (officeSimMode === 'briefing') activeOfficeMode = 'briefing';
    else if (officeSimMode === 'shalat') activeOfficeMode = 'shalat';
    else if (officeSimMode === 'idle' || officeSimMode === 'pantry') activeOfficeMode = 'idle';
    else if (isSessionWorking || bus.projectSlug) activeOfficeMode = s.isBriefing ? 'briefing' : 'work';
    else if (pInfo.activePrayer) activeOfficeMode = 'shalat';
    else activeOfficeMode = 'idle';

    const rotShift = Math.floor(Date.now() / 32000) % IDLE_ACTIVITY_SLOTS.length;
    const collabIdx = Math.floor(Date.now() / 13000) % Math.max(1, peers.length);
    const activeCollab = peers[collabIdx] || null;
    const snap = snapAgentsNextSync;
    snapAgentsNextSync = false;

    crew.forEach((member, idx) => {
      const ag = agents3d.get(member.id);
      if (!ag) return;

      if (activeOfficeMode === 'briefing') {
        const bSpot = BRIEFING_SPOTS[member.id] || BRIEFING_SPOTS.orchestrator;
        const isLdr = member.id === 'orchestrator';
        setAgentTarget(
          ag,
          bSpot,
          isLdr ? 'Briefing' : 'Meeting',
          isLdr ? `📋 Briefing 4-Gate · ${member.model}` : `💬 "${peers[idx % Math.max(1, peers.length)]?.shortChat || 'Siap eksekusi!'}"`,
          snap
        );
        return;
      }

      if (activeOfficeMode === 'shalat') {
        const pSpot = PRAYER_SPOTS[member.id] || PRAYER_SPOTS.orchestrator;
        const prayerName = pInfo.activePrayer?.name || pInfo.nextPrayer.name;
        setAgentTarget(
          ag,
          pSpot,
          'Shalat',
          member.id === 'orchestrator' ? `🕌 Imam Shalat ${prayerName}` : `🕌 Jamaah Shalat ${prayerName}`,
          snap
        );
        return;
      }

      if (activeOfficeMode === 'idle') {
        const slot = IDLE_ACTIVITY_SLOTS[(idx + rotShift) % IDLE_ACTIVITY_SLOTS.length];
        const chatLine = NATURAL_CHAT_LINES[(idx + rotShift) % NATURAL_CHAT_LINES.length];
        const bTxt = slot.pose === 'chat' ? chatLine : slot.note;
        setAgentTarget(ag, slot, slot.label, bTxt, snap);
        return;
      }

      const isLeader = member.id === 'orchestrator';
      const roleBus = bus.roles?.[member.id];
      const isCollabSender = activeCollab && activeCollab.from === member.id && !member.active;
      if (isCollabSender && WORK_STATIONS[activeCollab.to]) {
        const dst = WORK_STATIONS[activeCollab.to];
        const visitSpot = {
          pos: [dst.pos[0] + 0.78, 0, dst.pos[2] - 0.52],
          facing: Math.atan2(-0.78, 0.52),
          seated: false,
          pose: 'chat',
        };
        const shortDialog = activeCollab.shortChat || activeCollab.label;
        setAgentTarget(ag, visitSpot, 'Handoff', `💬 "${shortDialog}"`, snap);
        return;
      }

      const spot = WORK_STATIONS[member.id] || BRIEFING_SPOTS[member.id];
      let bubble = roleBus?.handoff ? `${roleBus.metric} · ${roleBus.handoff}` : `${member.task}`;
      if (isLeader) {
        const targets = activeSpecialists.slice(0, 2).join(', ') || '7 Spesialis';
        bubble = isSessionWorking
          ? `👑 Koordinasi → ${targets}`
          : `👑 Lead Studio (${bus.projectSlug || 'Siap'} · ${bus.readinessPct ?? 100}%)`;
      }
      const stLbl = member.active ? 'Working' : (roleBus?.status || member.state || 'Active');
      setAgentTarget(ag, spot, stLbl, bubble, snap);
    });

    renderRoleCollabCard(s);
    if (!animEnabled) requestSingle3DRender();
  }

  let prevTime3D = performance.now();
  const agentListScratch = [];

  function animate3D(now) {
    if (!threeReady || !animEnabled || activeTab !== 'office' || document.hidden) {
      officeRafId = 0;
      return;
    }
    officeRafId = requestAnimationFrame(animate3D);

    const frameMs = now - prevTime3D;
    const dt = Math.min(0.05, Math.max(0.001, frameMs / 1000));
    prevTime3D = now;

    // Adaptive DPR Guard during camera interaction (Modul 1.2: > 26ms x3 -> DPR 1.0)
    if (isCameraDragging) {
      if (frameMs > 26 && currentDpr > 1.0) {
        slowDragFrames++;
        if (slowDragFrames >= 3) {
          currentDpr = 1.0;
          renderer.setPixelRatio(1.0);
          resize3D();
        }
      } else {
        slowDragFrames = 0;
      }
      // DRAG FAST-PATH: zero DOM text/class mutations, zero 2D canvas draw, zero shadow rebuild!
      updateControlsSyncedClamp();
      projectLabelsFast();
      renderer.render(scene, camera);
      return;
    }

    const tSec = now / 1000;
    const isWorkingGlobal = latestState?.status === 'working';

    for (let i = 0; i < serverLedMaterials.length; i++) {
      const pulse = 0.45 + 0.55 * Math.sin(tSec * 4.5 + i * 1.2);
      serverLedMaterials[i].emissiveIntensity = isWorkingGlobal ? 0.5 + pulse : 0.3;
    }
    for (let i = 0; i < coffeeSteamParticles.length; i++) {
      const p = coffeeSteamParticles[i];
      const u = (tSec * 0.55 + p.offset) % 1;
      p.mesh.position.y = p.baseY + u * 0.34;
      p.mesh.position.x = p.baseX + Math.sin(tSec * 2 + p.offset) * 0.025;
      p.mat.opacity = 0.42 * (1 - u);
    }
    if (tvVideoCtx && tvVideoTex && now - lastTvDrawMs > 85) {
      lastTvDrawMs = now;
      drawLiveTvVideoFrame(tvVideoCtx, 320, 180, tSec);
      tvVideoTex.needsUpdate = true;
    }
    for (let i = 0; i < deskSideGlowMats.length; i++) {
      deskSideGlowMats[i].emissiveIntensity = activeOfficeMode === 'work' ? 0.55 + 0.35 * Math.sin(tSec * 3.6 + i * 1.1) : 0.32;
    }
    if (leaderRingMat) {
      leaderRingMat.opacity = activeOfficeMode === 'work' ? 0.62 + 0.28 * Math.sin(tSec * 4.0) : 0.24;
    }

    const showCmdBeams = activeOfficeMode === 'work';
    for (let i = 0; i < commandBeams.length; i++) {
      const beam = commandBeams[i];
      const targetAg = agents3d.get(beam.targetId);
      const targetBusy = showCmdBeams && targetAg && (targetAg.state === 'Working' || targetAg.state === 'Handoff' || targetAg.pose === 'work');
      const showOrb = showCmdBeams && (targetBusy || (beam.isQc && isWorkingGlobal));
      beam.lineMat.opacity = !showCmdBeams ? 0.04 : targetAg?.state === 'Working' ? 0.82 : beam.isQc ? 0.46 : 0.2;
      if (showOrb) {
        const u = (tSec * (beam.isQc ? 0.55 : 0.68) + beam.phaseOffset) % 1;
        beam.curve.getPoint(u, beam.orb.position);
        beam.orbMat.opacity = 0.9;
      } else {
        beam.orbMat.opacity = 0;
      }
    }
    for (let i = 0; i < peerBeams.length; i++) {
      const pb = peerBeams[i];
      pb.lineMat.opacity = showCmdBeams ? 0.34 : 0.04;
      if (showCmdBeams) {
        const u = (tSec * 0.48 + pb.phaseOffset) % 1;
        pb.curve.getPoint(u, pb.orb.position);
        pb.orbMat.opacity = 0.92;
      } else {
        pb.orbMat.opacity = 0;
      }
    }

    agentListScratch.length = 0;
    for (const ag of agents3d.values()) agentListScratch.push(ag);
    const spotlightIdx = Math.floor(tSec / 5.5) % Math.max(1, agentListScratch.length);
    let anyAgentWalking = false;

    for (let idx = 0; idx < agentListScratch.length; idx++) {
      const ag = agentListScratch[idx];
      let walking = false;
      const next = ag.waypoints[0];
      if (next) {
        const dx = next.x - ag.root.position.x;
        const dz = next.z - ag.root.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.06) {
          ag.root.position.set(next.x, 0, next.z);
          ag.waypoints.shift();
        } else {
          walking = true;
          anyAgentWalking = true;
          const spd = Math.min(dist, dt * 3.35);
          let stepX = (dx / dist) * spd;
          let stepZ = (dz / dist) * spd;

          // Personal-space steering between walking agents (validated against AABB obstacles!)
          for (let j = 0; j < agentListScratch.length; j++) {
            if (j === idx) continue;
            const other = agentListScratch[j];
            const ox = ag.root.position.x - other.root.position.x;
            const oz = ag.root.position.z - other.root.position.z;
            const od = Math.hypot(ox, oz);
            if (od > 0.01 && od < 0.62) {
              const push = ((0.62 - od) / 0.62) * dt * 1.45;
              stepX += (ox / od) * push;
              stepZ += (oz / od) * push;
            }
          }

          const candX = ag.root.position.x + stepX;
          const candZ = ag.root.position.z + stepZ;
          if (!isBlockedXZ(candX, candZ, 0.11)) {
            ag.root.position.x = candX;
            ag.root.position.z = candZ;
          } else {
            // Pure path vector fallback if personal-space push touched obstacle margin
            ag.root.position.x += (dx / dist) * spd;
            ag.root.position.z += (dz / dist) * spd;
          }
          const heading = Math.atan2(dx, dz);
          ag.root.rotation.y += Math.atan2(Math.sin(heading - ag.root.rotation.y), Math.cos(heading - ag.root.rotation.y)) * 0.24;
        }
      }
      if (!walking) {
        ag.root.rotation.y += Math.atan2(Math.sin(ag.facing - ag.root.rotation.y), Math.cos(ag.facing - ag.root.rotation.y)) * 0.16;
      }

      // 3D Signal Ring (`sigRing` / halo wave) on Working, Handoff, or Selected agents
      const ringActive = ag.state === 'Working' || ag.state === 'Handoff' || selectedAgentId === ag.id;
      if (ringActive) {
        const wave = (tSec * 1.15 + ag.posePhase * 0.3) % 1;
        const s = 0.85 + wave * 0.85;
        ag.sigRing.scale.set(s, s, 1);
        ag.sigRingMat.opacity = (1 - wave) * (ag.state === 'Working' ? 0.85 : 0.62);
      } else if (ag.sigRingMat.opacity !== 0) {
        ag.sigRingMat.opacity = 0;
      }

      // Multi-phase natural biomechanical routines (never stiff freeze!)
      const subPhase = Math.floor((tSec * 0.24 + ag.posePhase) % 4);
      const swing = walking ? Math.sin(tSec * 9.8 + ag.posePhase) * 0.54 : 0;
      const poseNow = walking ? 'walk' : (ag.pose || 'work');
      const seatedNow = !walking && (ag.seated || poseNow === 'tv' || poseNow === 'read' || poseNow === 'listen');

      ag.body.rotation.z = 0;
      ag.body.rotation.x = 0;
      ag.body.position.x = 0;
      ag.leftLeg.rotation.z = 0;
      ag.rightLeg.rotation.z = 0;
      ag.mugProp.visible = !walking && poseNow === 'coffee';
      ag.bookProp.visible = !walking && poseNow === 'read';

      if (poseNow === 'pray') {
        const cyc = (tSec * 0.22) % 1;
        const ruku = cyc > 0.45 && cyc < 0.7;
        ag.body.rotation.x = ruku ? 0.55 : 0.04;
        ag.leftLeg.rotation.x = 0;
        ag.rightLeg.rotation.x = 0;
        ag.leftArm.rotation.x = ruku ? -0.55 : -0.78;
        ag.rightArm.rotation.x = ruku ? -0.55 : -0.78;
        ag.head.rotation.set(ruku ? 0.2 : 0.08, 0, 0);
        ag.body.position.y = 0;
      } else if (poseNow === 'qc') {
        // Inspecting QC Whiteboard & Server Rack multi-phase routine
        const lookRack = subPhase === 2;
        ag.head.rotation.y = lookRack ? -0.45 + Math.sin(tSec * 1.8) * 0.1 : Math.sin(tSec * 1.5 + ag.posePhase) * 0.22;
        ag.head.rotation.x = subPhase === 1 ? -0.12 : 0.05 * Math.sin(tSec * 2.4);
        ag.leftLeg.rotation.x = 0;
        ag.rightLeg.rotation.x = 0;
        ag.rightArm.rotation.x = subPhase === 0 ? -0.95 + Math.sin(tSec * 5.2) * 0.18 : -0.35;
        ag.leftArm.rotation.x = lookRack ? -0.55 : -0.2;
        ag.body.position.y = Math.sin(tSec * 2.0 + ag.posePhase) * 0.01;
      } else {
        const typingNow = !walking && poseNow === 'work';
        const gesturing = !walking && (poseNow === 'brief' || poseNow === 'chat');
        const reading = !walking && poseNow === 'read';
        const coffeeHold = !walking && poseNow === 'coffee';
        const watchingTv = !walking && poseNow === 'tv';

        if (typingNow) {
          // Phase 0/1: active dual-monitor typing; Phase 2: glance at side monitor; Phase 3: thoughtful nod
          const sideGlance = subPhase === 2 ? 0.34 : Math.sin(tSec * 1.6 + ag.posePhase) * 0.16;
          ag.head.rotation.y = sideGlance;
          ag.head.rotation.x = subPhase === 3 ? 0.1 * Math.sin(tSec * 4.2) : Math.sin(tSec * 2.6 + ag.posePhase) * 0.06;
        } else if (gesturing) {
          ag.head.rotation.y = Math.sin(tSec * 2.8 + ag.posePhase) * 0.26;
          ag.head.rotation.x = Math.sin(tSec * 4.4 + ag.posePhase) * 0.09;
        } else if (reading) {
          ag.head.rotation.y = Math.sin(tSec * 1.1 + ag.posePhase) * 0.14;
          ag.head.rotation.x = 0.22 + Math.sin(tSec * 2.0) * 0.04;
        } else if (coffeeHold) {
          const sipping = subPhase === 1;
          ag.head.rotation.y = Math.sin(tSec * 1.3 + ag.posePhase) * 0.2;
          ag.head.rotation.x = sipping ? -0.14 : 0.04;
        } else if (watchingTv) {
          ag.head.rotation.y = subPhase === 3 ? 0.28 : Math.sin(tSec * 0.9 + ag.posePhase) * 0.08;
          ag.head.rotation.x = -0.06 + Math.sin(tSec * 1.8) * 0.04;
        } else {
          ag.head.rotation.set(0, 0, 0);
        }

        ag.leftLeg.rotation.x = seatedNow ? -Math.PI / 2.2 : swing;
        ag.rightLeg.rotation.x = seatedNow ? -Math.PI / 2.2 : -swing;

        const tapSpd = ag.state === 'Working' ? 13.5 : 8.5;
        const tapAmp = subPhase === 2 ? 0.03 : (ag.state === 'Working' ? 0.14 : 0.08);
        ag.leftArm.rotation.x = walking
          ? -swing
          : typingNow
            ? -1.04 + Math.sin(tSec * tapSpd + ag.posePhase) * tapAmp
            : reading
              ? -0.92
              : gesturing
                ? -0.48 + Math.sin(tSec * 4.2 + ag.posePhase) * 0.28
                : -0.08;
        ag.rightArm.rotation.x = walking
          ? swing
          : typingNow
            ? -1.04 + Math.cos(tSec * tapSpd + ag.posePhase) * tapAmp
            : coffeeHold
              ? (subPhase === 1 ? -1.28 : -0.78 + Math.sin(tSec * 1.8 + ag.posePhase) * 0.12)
              : reading
                ? -0.92 + (subPhase === 2 ? Math.sin(tSec * 5) * 0.08 : 0)
                : gesturing
                  ? -0.55 + Math.cos(tSec * 4.0 + ag.posePhase) * 0.26
                  : -0.08;

        ag.body.position.y = (seatedNow ? -0.15 : 0) + Math.sin(tSec * 2.2 + ag.posePhase) * 0.01;
      }

      // Diff-checked DOM label updates (mutates DOM ONLY when text/state actually changes!)
      const d = ag.dom;
      const isWork = ag.state === 'Working';
      const isHandoff = ag.state === 'Handoff' || /Perlu|Butuh/i.test(ag.state);
      const modeCls = isWork ? 'working' : (isHandoff ? 'handoff' : 'ready');
      if (d.lastModeCls !== modeCls) {
        d.lastModeCls = modeCls;
        d.chip.classList.toggle('working', modeCls === 'working');
        d.chip.classList.toggle('handoff', modeCls === 'handoff');
        d.chip.classList.toggle('ready', modeCls === 'ready');
      }
      if (d.lastState !== ag.state) {
        d.lastState = ag.state;
        d.chipState.textContent = ag.state;
      }
      const shortBub = ag.bubbleText.length > 58 ? ag.bubbleText.slice(0, 56) + '…' : ag.bubbleText;
      if (d.lastBubble !== shortBub) {
        d.lastBubble = shortBub;
        d.bubble.textContent = shortBub;
      }
      const showBub = selectedAgentId === ag.id || (!selectedAgentId && (ag.state === 'Handoff' || idx === spotlightIdx));
      if (d.lastShow !== showBub) {
        d.lastShow = showBub;
        d.el.classList.toggle('show-bubble', showBub);
      }
    }

    // Shadow Throttling: rebuild shadow map ONLY at ~13Hz while an agent is walking!
    if (anyAgentWalking && now - lastShadowUpdateMs > 75) {
      lastShadowUpdateMs = now;
      renderer.shadowMap.needsUpdate = true;
    }

    updateControlsSyncedClamp();
    projectLabelsFast();
    renderer.render(scene, camera);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // MODUL 2: LIVE KNOWLEDGE GRAPH & ZERO-NPM SQLITE FTS5 MEMORY CRUD
  // ═══════════════════════════════════════════════════════════════════════════
  const brainCanvas = document.getElementById('brain-canvas');
  const bctx = brainCanvas ? brainCanvas.getContext('2d') : null;
  const brainSearchInput = document.getElementById('brain-search');
  const niTitle = document.getElementById('ni-title');
  const niBadge = document.getElementById('ni-badge');
  const niDetail = document.getElementById('ni-detail');
  const niBtnEdit = document.getElementById('ni-btn-edit');
  const niBtnDel = document.getElementById('ni-btn-del');

  let brainCam = { x: 0, y: 0, zoom: 0.92 };
  let brainCamTarget = null;
  let brainNodes = [];
  let brainEdges = [];
  let brainGraphKey = '';
  let brainSearchQuery = '';
  let brainMatchedIds = new Set();
  let draggingNode = null;
  let panningBrain = false;
  let pointerStart = { x: 0, y: 0, camX: 0, camY: 0, moved: false };
  let hoverNodeId = '';
  let selectedNodeId = 'core';
  let brainRafId = 0;

  function resizeBrainCanvas() {
    if (!brainCanvas) return;
    const rect = brainCanvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    brainCanvas.width = Math.round((rect.width || 380) * dpr);
    brainCanvas.height = Math.round((rect.height || 300) * dpr);
  }

  function updateNodeInspector(node) {
    if (!node || !niTitle || !niBadge || !niDetail) return;
    niTitle.textContent = node.fullTitle || node.label || node.id;
    niDetail.textContent = node.detail || '';
    const isRO = node.readOnly !== false;
    niBadge.className = `ni-badge ${isRO ? 'readonly' : 'editable'}`;
    niBadge.textContent = isRO
      ? (node.systemBadge || '🔒 Aturan Sistem (Read-Only)')
      : `✎ Memori Dinamis (${node.category || 'general'})`;
    if (niBtnEdit) niBtnEdit.disabled = isRO;
    if (niBtnDel) niBtnDel.disabled = isRO;
  }

  function buildBrainLayout(sb) {
    const rawNodes = sb?.graph?.nodes || [];
    const key = rawNodes.map((n) => `${n.id}:${n.label}`).join('|');
    if (key === brainGraphKey && brainNodes.length) return;
    brainGraphKey = key;

    const prevPos = new Map(brainNodes.map((n) => [n.id, { wx: n.wx, wy: n.wy }]));
    const inner = rawNodes.filter((n) => ['subagents', 'trainer', 'adaptive_memory', 'moc'].includes(n.group));
    const rules = rawNodes.filter((n) => n.group === 'rule_skill' || n.group === 'leaf');
    const mems = rawNodes.filter((n) => n.group === 'mem');
    const coreRaw = rawNodes.find((n) => n.id === 'core') || {
      id: 'core', label: 'SoGTM Core', group: 'core', readOnly: true, detail: 'Pusat orkestrasi Studio SoGTM',
    };

    const created = [{ ...coreRaw, wx: 0, wy: 0, r: 15, color: '#057A7C', isHub: true }];
    const hubPos = new Map();

    inner.forEach((n, i) => {
      const a = (i / Math.max(1, inner.length)) * Math.PI * 2 - Math.PI / 2;
      const p = prevPos.get(n.id);
      const wx = p ? p.wx : Math.cos(a) * 96;
      const wy = p ? p.wy : Math.sin(a) * 96;
      const col = n.group === 'moc' ? '#2796A3' : n.group === 'trainer' ? '#D97706' : n.group === 'subagents' ? '#128C94' : '#2EB3C0';
      hubPos.set(n.id, { wx, wy, a });
      created.push({ ...n, wx, wy, r: 10, color: col, isHub: true });
    });

    rules.forEach((n, i) => {
      const hp = hubPos.get(n.hub);
      const baseA = hp ? hp.a + ((i % 3) - 1) * 0.24 : (i / Math.max(1, rules.length)) * Math.PI * 2;
      const p = prevPos.get(n.id);
      created.push({
        ...n,
        wx: p ? p.wx : Math.cos(baseA) * 164,
        wy: p ? p.wy : Math.sin(baseA) * 164,
        r: 7,
        color: '#15254E',
        isHub: false,
      });
    });

    mems.forEach((n, i) => {
      const a = (i / Math.max(1, mems.length)) * Math.PI * 2 + 0.28;
      const p = prevPos.get(n.id);
      created.push({
        ...n,
        wx: p ? p.wx : Math.cos(a) * 206,
        wy: p ? p.wy : Math.sin(a) * 206,
        r: 7.4,
        color: '#5CE1E6',
        isHub: false,
      });
    });

    // Anti-collision repulsion passes so nodes never overlap
    for (let iter = 0; iter < 18; iter++) {
      for (let i = 1; i < created.length; i++) {
        for (let j = i + 1; j < created.length; j++) {
          const a = created[i], b = created[j];
          const dx = b.wx - a.wx, dy = b.wy - a.wy;
          const d = Math.hypot(dx, dy) || 0.01;
          const minD = a.r + b.r + 24;
          if (d < minD) {
            const push = (minD - d) * 0.42;
            const ux = dx / d, uy = dy / d;
            if (!a.isHub) { a.wx -= ux * push; a.wy -= uy * push; }
            if (!b.isHub) { b.wx += ux * push; b.wy += uy * push; }
          }
        }
      }
    }

    if (!brainNodes.length && brainCanvas) {
      const rect = brainCanvas.getBoundingClientRect();
      const minDim = Math.min(rect.width || 370, rect.height || 300);
      brainCam = { x: 0, y: 0, zoom: Math.max(0.66, Math.min(1.05, (minDim - 36) / 410)) };
    }
    brainNodes = created;
    brainEdges = sb?.graph?.edges || [];

    const curSel = brainNodes.find((n) => n.id === selectedNodeId) || brainNodes[0];
    if (curSel) updateNodeInspector(curSel);
  }

  function brainWorldToScreen(wx, wy, w, h) {
    return [w / 2 + (wx + brainCam.x) * brainCam.zoom, h / 2 + (wy + brainCam.y) * brainCam.zoom];
  }
  function brainScreenToWorld(sx, sy, w, h) {
    return [(sx - w / 2) / brainCam.zoom - brainCam.x, (sy - h / 2) / brainCam.zoom - brainCam.y];
  }
  function pickBrainNode(sx, sy) {
    if (!brainCanvas) return null;
    const rect = brainCanvas.getBoundingClientRect();
    const [wx, wy] = brainScreenToWorld(sx, sy, rect.width || 380, rect.height || 300);
    let best = null, bestD = 24 / brainCam.zoom;
    for (const n of brainNodes) {
      const d = Math.hypot(n.wx - wx, n.wy - wy);
      if (d < bestD) { bestD = d; best = n; }
    }
    return best;
  }

  brainCanvas?.addEventListener('pointerdown', (e) => {
    const rect = brainCanvas.getBoundingClientRect();
    const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    brainCamTarget = null;
    pointerStart = { x: sx, y: sy, camX: brainCam.x, camY: brainCam.y, moved: false };
    const hit = pickBrainNode(sx, sy);
    if (hit && hit.id !== 'core') draggingNode = hit; else panningBrain = true;
    brainCanvas.setPointerCapture(e.pointerId);
  });
  brainCanvas?.addEventListener('pointermove', (e) => {
    const rect = brainCanvas.getBoundingClientRect();
    const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    if (draggingNode) {
      if (Math.hypot(sx - pointerStart.x, sy - pointerStart.y) > 4) pointerStart.moved = true;
      const [wx, wy] = brainScreenToWorld(sx, sy, rect.width || 380, rect.height || 300);
      draggingNode.wx = wx;
      draggingNode.wy = wy;
    } else if (panningBrain) {
      if (Math.hypot(sx - pointerStart.x, sy - pointerStart.y) > 4) pointerStart.moved = true;
      brainCam.x = pointerStart.camX + (sx - pointerStart.x) / brainCam.zoom;
      brainCam.y = pointerStart.camY + (sy - pointerStart.y) / brainCam.zoom;
    } else {
      const hNode = pickBrainNode(sx, sy);
      hoverNodeId = hNode ? hNode.id : '';
      brainCanvas.style.cursor = hNode ? 'pointer' : 'grab';
    }
  });
  brainCanvas?.addEventListener('pointerup', (e) => {
    const rect = brainCanvas.getBoundingClientRect();
    const hit = !pointerStart.moved ? pickBrainNode(e.clientX - rect.left, e.clientY - rect.top) : null;
    if (hit) {
      selectedNodeId = hit.id;
      updateNodeInspector(hit);
    }
    draggingNode = null;
    panningBrain = false;
    try { brainCanvas.releasePointerCapture(e.pointerId); } catch {}
  });
  brainCanvas?.addEventListener('wheel', (e) => {
    e.preventDefault();
    brainCamTarget = null;
    brainCam.zoom = Math.max(0.5, Math.min(2.6, brainCam.zoom * (e.deltaY < 0 ? 1.12 : 0.89)));
  }, { passive: false });

  document.getElementById('btn-brain-reset')?.addEventListener('click', () => {
    brainSearchQuery = '';
    brainMatchedIds.clear();
    if (brainSearchInput) brainSearchInput.value = '';
    brainGraphKey = '';
    brainCamTarget = { x: 0, y: 0, zoom: 0.85 };
    if (latestState?.secondBrain) buildBrainLayout(latestState.secondBrain);
  });

  // Live Search + Auto-Pan & Zoom onto Matching Node (Modul 2.2)
  brainSearchInput?.addEventListener('input', () => {
    const q = String(brainSearchInput.value || '').trim().toLowerCase();
    brainSearchQuery = q;
    brainMatchedIds.clear();
    if (!q) {
      brainCamTarget = { x: 0, y: 0, zoom: 0.85 };
      return;
    }
    let firstMatch = null;
    for (const n of brainNodes) {
      const hay = `${n.id} ${n.label} ${n.fullTitle || ''} ${n.detail || ''} ${n.category || ''}`.toLowerCase();
      if (hay.includes(q)) {
        brainMatchedIds.add(n.id);
        if (!firstMatch) firstMatch = n;
      }
    }
    if (firstMatch) {
      selectedNodeId = firstMatch.id;
      updateNodeInspector(firstMatch);
      brainCamTarget = {
        x: -firstMatch.wx,
        y: -firstMatch.wy,
        zoom: Math.max(brainCam.zoom, 1.32),
      };
    }
  });

  function drawBrainFrame(now) {
    if (!bctx || !brainCanvas || !latestState?.secondBrain) return;
    const sb = latestState.secondBrain;
    buildBrainLayout(sb);

    if (brainCamTarget) {
      brainCam.x += (brainCamTarget.x - brainCam.x) * 0.14;
      brainCam.y += (brainCamTarget.y - brainCam.y) * 0.14;
      brainCam.zoom += (brainCamTarget.zoom - brainCam.zoom) * 0.14;
      if (
        Math.abs(brainCamTarget.x - brainCam.x) < 0.4 &&
        Math.abs(brainCamTarget.y - brainCam.y) < 0.4 &&
        Math.abs(brainCamTarget.zoom - brainCam.zoom) < 0.01
      ) {
        brainCamTarget = null;
      }
    }

    // Gentle live repulsion when dragging a node so neighbors part smoothly
    if (draggingNode) {
      for (let i = 1; i < brainNodes.length; i++) {
        const n = brainNodes[i];
        if (n === draggingNode || n.isHub) continue;
        const dx = n.wx - draggingNode.wx, dy = n.wy - draggingNode.wy;
        const d = Math.hypot(dx, dy) || 0.01;
        if (d < 36) {
          n.wx += (dx / d) * (36 - d) * 0.25;
          n.wy += (dy / d) * (36 - d) * 0.25;
        }
      }
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = brainCanvas.getBoundingClientRect();
    const W = rect.width || 380, H = rect.height || 300;
    if (brainCanvas.width !== Math.round(W * dpr) || brainCanvas.height !== Math.round(H * dpr)) {
      brainCanvas.width = Math.round(W * dpr);
      brainCanvas.height = Math.round(H * dpr);
    }

    const tSec = now / 1000;
    const live = sb.live || {};
    const activeSet = new Set(live.activeNodeIds || ['core']);
    const isFiring = Boolean(live.isFiring);

    bctx.save();
    bctx.scale(dpr, dpr);
    bctx.fillStyle = isLight ? '#EBF3F5' : '#081126';
    bctx.fillRect(0, 0, W, H);

    const nodePos = new Map();
    for (let i = 0; i < brainNodes.length; i++) {
      const n = brainNodes[i];
      const wobble = n.id === 'core' || draggingNode === n ? 0 : Math.sin(tSec * 1.3 + i) * 2.2;
      const [sx, sy] = brainWorldToScreen(n.wx + wobble, n.wy + Math.cos(tSec * 1.05 + i * 0.7) * 2.2, W, H);
      nodePos.set(n.id, { ...n, sx, sy });
    }

    // Core Concentric Ripple Waves (Modul 2.1)
    const corePt = nodePos.get('core');
    if (corePt) {
      for (let wIdx = 0; wIdx < 2; wIdx++) {
        const u = (tSec * (isFiring ? 0.55 : 0.28) + wIdx * 0.5) % 1;
        const rr = (corePt.r + u * 46) * brainCam.zoom;
        bctx.strokeStyle = isLight
          ? `rgba(5, 122, 124, ${(1 - u) * 0.36})`
          : `rgba(92, 225, 230, ${(1 - u) * 0.42})`;
        bctx.lineWidth = 1.5;
        bctx.beginPath();
        bctx.arc(corePt.sx, corePt.sy, rr, 0, Math.PI * 2);
        bctx.stroke();
      }
    }

    // Edges
    const activeEdgeKeys = new Set((live.activePathways || []).map(([a, b]) => `${a}->${b}`));
    for (let i = 0; i < brainEdges.length; i++) {
      const [a, b] = brainEdges[i];
      const pa = nodePos.get(a), pb = nodePos.get(b);
      if (!pa || !pb) continue;
      const isPath = activeEdgeKeys.has(`${a}->${b}`) || activeEdgeKeys.has(`${b}->${a}`);
      const hl = isPath || a === selectedNodeId || b === selectedNodeId;
      bctx.strokeStyle = isPath
        ? (isFiring ? 'rgba(92, 225, 230, 0.88)' : 'rgba(39, 150, 163, 0.68)')
        : hl ? '#2EB3C0' : (isLight ? 'rgba(21, 37, 78, 0.13)' : 'rgba(110, 129, 152, 0.16)');
      bctx.lineWidth = isPath ? 2.2 : 1;
      bctx.beginPath();
      bctx.moveTo(pa.sx, pa.sy);
      bctx.lineTo(pb.sx, pb.sy);
      bctx.stroke();
    }

    // Synaptic Impulses Along Active Pathways (100% Concentric RadialGradient!)
    const speed = isFiring ? 0.92 : 0.36;
    const pathways = live.activePathways || [];
    for (let pIdx = 0; pIdx < pathways.length; pIdx++) {
      const [a, b] = pathways[pIdx];
      const pa = nodePos.get(a), pb = nodePos.get(b);
      if (!pa || !pb) continue;
      const u = (tSec * speed + pIdx * 0.23) % 1;
      const px = pa.sx + (pb.sx - pa.sx) * u;
      const py = pa.sy + (pb.sy - pa.sy) * u;
      const glowR = isFiring ? 8 : 6;
      const grad = bctx.createRadialGradient(px, py, 0, px, py, glowR);
      grad.addColorStop(0, '#FDFEFE');
      grad.addColorStop(0.5, '#5CE1E6');
      grad.addColorStop(1, 'rgba(92, 225, 230, 0)');
      bctx.fillStyle = grad;
      bctx.beginPath();
      bctx.arc(px, py, glowR, 0, Math.PI * 2);
      bctx.fill();
    }

    // Nodes (Active Glow = 1.0, Passive Nodes = 0.35 opacity per Modul 2.1!)
    for (const n of nodePos.values()) {
      const isAct = activeSet.has(n.id);
      const isMatch = brainMatchedIds.has(n.id);
      const sel = n.id === selectedNodeId || n.id === hoverNodeId || isMatch;
      const dimBySearch = brainSearchQuery && !isMatch && n.id !== selectedNodeId;
      bctx.globalAlpha = dimBySearch ? 0.2 : (isAct || sel ? 1.0 : 0.35);

      const drawR = Math.max(4.5, n.r * Math.min(1.35, Math.max(0.82, brainCam.zoom)));
      if (isAct || isMatch) {
        bctx.strokeStyle = isMatch ? '#F59E0B' : 'rgba(92, 225, 230, 0.72)';
        bctx.lineWidth = 2;
        bctx.beginPath();
        bctx.arc(n.sx, n.sy, drawR + 4 + 1.8 * Math.sin(tSec * 3.8), 0, Math.PI * 2);
        bctx.stroke();
      }
      if (sel) {
        bctx.strokeStyle = isLight ? '#15254E' : '#FDFEFE';
        bctx.lineWidth = 2.2;
        bctx.beginPath();
        bctx.arc(n.sx, n.sy, drawR + 6.5, 0, Math.PI * 2);
        bctx.stroke();
      }
      bctx.fillStyle = isLight && n.color === '#15254E' ? '#15254E' : (n.color === '#15254E' ? '#2EB3C0' : n.color);
      bctx.beginPath();
      bctx.arc(n.sx, n.sy, drawR, 0, Math.PI * 2);
      bctx.fill();
    }
    bctx.globalAlpha = 1.0;

    // Semantic Zoom Labels (Modul 2.2: parent hubs when zoomed out, child labels on zoom-in / hover / select / search)
    const zoomedIn = brainCam.zoom >= 0.96;
    bctx.font = '600 10px Poppins, sans-serif';
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    const placedLbls = [];

    for (const n of nodePos.values()) {
      const isFocus = n.id === selectedNodeId || n.id === hoverNodeId || brainMatchedIds.has(n.id);
      const show = n.isHub || isFocus || (zoomedIn && (activeSet.has(n.id) || brainCam.zoom >= 1.16));
      if (!show) continue;
      const tw = bctx.measureText(n.label).width + 10;
      const ly = n.sy + n.r + 12;
      const box = { l: n.sx - tw / 2, r: n.sx + tw / 2, t: ly - 8, b: ly + 8 };
      if (!isFocus && placedLbls.some((p) => box.l < p.r && box.r > p.l && box.t < p.b && box.b > p.t)) {
        continue;
      }
      placedLbls.push(box);
      bctx.fillStyle = isLight ? 'rgba(253, 254, 254, 0.95)' : 'rgba(8, 17, 38, 0.94)';
      bctx.strokeStyle = isFocus
        ? '#2EB3C0'
        : (isLight ? 'rgba(21, 37, 78, 0.18)' : 'rgba(92, 225, 230, 0.32)');
      bctx.lineWidth = isFocus ? 1.4 : 1;
      bctx.beginPath();
      bctx.roundRect(box.l, box.t, tw, 16, 5);
      bctx.fill();
      bctx.stroke();
      bctx.fillStyle = isLight ? '#15254E' : '#FDFEFE';
      bctx.fillText(n.label, n.sx, ly);
    }

    bctx.restore();
  }

  function renderBrainLoop(now) {
    if (activeTab !== 'brain' || document.hidden) {
      brainRafId = 0;
      return;
    }
    brainRafId = requestAnimationFrame(renderBrainLoop);
    drawBrainFrame(now);
  }

  function syncAnimationLoops() {
    if (threeReady && animEnabled && activeTab === 'office' && !document.hidden) {
      if (!officeRafId) {
        prevTime3D = performance.now();
        officeRafId = requestAnimationFrame(animate3D);
      }
    } else if (officeRafId) {
      cancelAnimationFrame(officeRafId);
      officeRafId = 0;
    }

    if (activeTab === 'brain' && !document.hidden) {
      if (!brainRafId) {
        brainRafId = requestAnimationFrame(renderBrainLoop);
      }
    } else if (brainRafId) {
      cancelAnimationFrame(brainRafId);
      brainRafId = 0;
    }
  }

  // ── SQLite + FTS5 Memory CRUD Controller (Modul 2.3) ───────────────────────
  const memEditorForm = document.getElementById('mem-editor-form');
  const memEditId = document.getElementById('mem-edit-id');
  const memEditTitle = document.getElementById('mem-edit-title');
  const memEditCat = document.getElementById('mem-edit-cat');
  const memEditSummary = document.getElementById('mem-edit-summary');
  const memFormStatus = document.getElementById('mem-form-status');
  const memFtsSearch = document.getElementById('mem-fts-search');
  const memoryListEl = document.getElementById('memory-list');
  let activeFtsQuery = '';

  async function callMemoryApi(payload) {
    const r4173 = await callOffice4173('/__office/memory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-SOGTM-Studio': '1' },
      body: JSON.stringify(payload),
    });
    if (r4173 && typeof r4173 === 'object') return r4173;
    return await apiPostJson('/api/memory', payload);
  }

  function openMemEditor(mem = null) {
    if (!memEditorForm) return;
    memEditId.value = mem?.id || '';
    memEditTitle.value = mem?.title || '';
    memEditCat.value = mem?.category || 'audio';
    memEditSummary.value = mem?.summary || '';
    if (memFormStatus) {
      memFormStatus.textContent = mem?.id ? `Mengedit ${mem.id} (SQLite FTS5)` : 'Tambah memori baru (SQLite FTS5 & MEMORY.md)';
    }
    memEditorForm.classList.remove('hidden');
    memEditTitle.focus();
  }

  document.getElementById('btn-mem-new')?.addEventListener('click', () => openMemEditor(null));
  document.getElementById('btn-mem-cancel')?.addEventListener('click', () => memEditorForm?.classList.add('hidden'));

  niBtnEdit?.addEventListener('click', () => {
    const node = brainNodes.find((n) => n.id === selectedNodeId);
    if (!node || node.readOnly !== false) return;
    openMemEditor({
      id: node.memId || node.id,
      title: node.fullTitle || node.label,
      category: node.category || 'general',
      summary: node.detail || '',
    });
  });

  niBtnDel?.addEventListener('click', async () => {
    const node = brainNodes.find((n) => n.id === selectedNodeId);
    if (!node || node.readOnly !== false) return;
    const res = await callMemoryApi({ action: 'delete', id: node.memId || node.id }).catch(() => null);
    if (res?.ok) {
      selectedNodeId = 'core';
      brainGraphKey = '';
      brainSyncChannel?.postMessage({ type: 'memory-mutated', ts: Date.now() });
      await pollState();
    }
  });

  memEditorForm?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const id = String(memEditId.value || '').trim();
    const title = String(memEditTitle.value || '').trim();
    const category = String(memEditCat.value || 'general').trim();
    const summary = String(memEditSummary.value || '').trim();
    if (!title || !summary) return;
    if (memFormStatus) memFormStatus.textContent = 'Menyimpan ke SQLite FTS5…';
    const res = await callMemoryApi({
      action: id ? 'edit' : 'add',
      id,
      title,
      category,
      summary,
    }).catch((e) => ({ ok: false, error: e.message }));
    if (res?.ok) {
      memEditorForm.classList.add('hidden');
      brainGraphKey = '';
      if (res.item?.id) selectedNodeId = res.item.id;
      brainSyncChannel?.postMessage({ type: 'memory-mutated', ts: Date.now() });
      await pollState();
      if (activeFtsQuery) runFtsSearch(activeFtsQuery);
    } else if (memFormStatus) {
      memFormStatus.textContent = `Gagal: ${res?.error || 'Read-Only / Gagal simpan'}`;
    }
  });

  let ftsDebounce = 0;
  async function runFtsSearch(q) {
    activeFtsQuery = q;
    if (!q) {
      if (latestState?.secondBrain?.memories) renderMemoryCards(latestState.secondBrain.memories);
      return;
    }
    const res = await callMemoryApi({ action: 'search', query: q }).catch(() => null);
    if (res?.ok && Array.isArray(res.items)) {
      renderMemoryCards(res.items);
    }
  }

  memFtsSearch?.addEventListener('input', () => {
    clearTimeout(ftsDebounce);
    const q = String(memFtsSearch.value || '').trim();
    ftsDebounce = setTimeout(() => runFtsSearch(q), 140);
  });

  function renderMemoryCards(memories) {
    if (!memoryListEl) return;
    const list = Array.isArray(memories) ? memories : [];
    if (!list.length) {
      memoryListEl.innerHTML = `<div class="empty-row">${activeFtsQuery ? 'Tidak ada hasil FTS5 yang cocok.' : 'Belum ada entri memori dinamis.'}</div>`;
      return;
    }
    memoryListEl.innerHTML = list.map((m) => `
      <div class="mem-card" data-mid="${escapeHtml(m.id)}">
        <div class="mem-head">
          <span class="mem-id">${escapeHtml(m.id)} · ${escapeHtml(m.category || 'general')}</span>
          <div class="mem-card-actions">
            <span class="muted-meta">${escapeHtml(m.updated || '')}</span>
            <button type="button" class="mini-btn mem-btn-focus" data-mid="${escapeHtml(m.id)}" title="Sorot di Graf">◈</button>
            <button type="button" class="mini-btn mem-btn-edit" data-mid="${escapeHtml(m.id)}" title="Edit Memori">✎</button>
            <button type="button" class="mini-btn btn-danger mem-btn-del" data-mid="${escapeHtml(m.id)}" title="Hapus Memori">🗑</button>
          </div>
        </div>
        <div class="mem-title">${escapeHtml(m.title)}</div>
        <div class="mem-summary">${escapeHtml(m.summary)}</div>
      </div>
    `).join('');

    memoryListEl.querySelectorAll('.mem-btn-focus').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.mid;
        const n = brainNodes.find((x) => x.id === id);
        if (n) {
          selectedNodeId = n.id;
          updateNodeInspector(n);
          brainCamTarget = { x: -n.wx, y: -n.wy, zoom: 1.35 };
          brainCanvas?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    memoryListEl.querySelectorAll('.mem-btn-edit').forEach((b) => {
      b.addEventListener('click', () => {
        const m = list.find((x) => x.id === b.dataset.mid);
        if (m) openMemEditor(m);
      });
    });

    memoryListEl.querySelectorAll('.mem-btn-del').forEach((b) => {
      b.addEventListener('click', async () => {
        const id = b.dataset.mid;
        if (!id) return;
        const res = await callMemoryApi({ action: 'delete', id }).catch(() => null);
        if (res?.ok) {
          brainGraphKey = '';
          brainSyncChannel?.postMessage({ type: 'memory-mutated', ts: Date.now() });
          await pollState();
          if (activeFtsQuery) runFtsSearch(activeFtsQuery);
        }
      });
    });
  }

  brainSyncChannel?.addEventListener('message', (ev) => {
    if (ev.data?.type === 'memory-mutated') {
      brainGraphKey = '';
      pollState();
    }
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // MODUL 3: TRANSPARENT 3-METRIC COST TAB & VIEWPORT-CLAMPED `ⓘ` POP-OVER
  // ═══════════════════════════════════════════════════════════════════════════
  const planEditDrawer = document.getElementById('plan-edit-drawer');
  const btnTogglePlanEdit = document.getElementById('btn-toggle-plan-edit');
  const planUsdInput = document.getElementById('plan-usd-input');
  const rateInput = document.getElementById('rate-input');
  const infoPopover = document.getElementById('info-popover');
  const ipTitle = document.getElementById('ip-title');
  const ipBody = document.getElementById('ip-body');
  const ipClose = document.getElementById('ip-close');

  btnTogglePlanEdit?.addEventListener('click', () => {
    planEditDrawer?.classList.toggle('hidden');
  });

  document.getElementById('btn-save-rate')?.addEventListener('click', async () => {
    const usdToIdr = Number(rateInput?.value);
    const monthlyPlanUsd = Number(planUsdInput?.value);
    const payload = {};
    if (Number.isFinite(usdToIdr) && usdToIdr >= 1000) payload.usdToIdr = Math.round(usdToIdr);
    if (Number.isFinite(monthlyPlanUsd) && monthlyPlanUsd >= 0) payload.monthlyPlanUsd = Number(monthlyPlanUsd.toFixed(2));
    try {
      const okBridge = await callOffice4173('/__office/set-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-SOGTM-Studio': '1' },
        body: JSON.stringify(payload),
      });
      if (!okBridge) {
        const qs = new URLSearchParams();
        if (payload.usdToIdr !== undefined) qs.set('usdToIdr', String(payload.usdToIdr));
        if (payload.monthlyPlanUsd !== undefined) qs.set('monthlyPlanUsd', String(payload.monthlyPlanUsd));
        await apiGetJson(`/api/set-config?${qs.toString()}`).catch(() => null);
      }
      planEditDrawer?.classList.add('hidden');
      await pollState();
    } catch {}
  });

  function closeInfoPopover() {
    infoPopover?.classList.add('hidden');
  }
  ipClose?.addEventListener('click', closeInfoPopover);

  function buildInfoPopoverData(key) {
    const c = latestState?.costs || {};
    const tb = c.tokenBreakdown || {};
    const acc = c.telemetryAccuracy || { pctExact: 100, exactStepsCount: 0, estimatedStepsCount: 0 };
    const planUsd = Number(c.monthlyPlanUsd ?? 19.99);
    const rate = Number(c.usdToIdr || 16300);
    const planRp = Math.round(planUsd * rate);
    const outs = Number(c.completedOutputsMonth || 0);
    const div = Math.max(1, outs);

    if (key === 'plan') {
      return {
        title: 'Pengaturan Paket Langganan & Kurs',
        html: `Anda menggunakan paket langganan bulanan tetap sehingga <strong>tagihan ekstra per perintah adalah Rp0 ($0.00)</strong>.<br><br>` +
          `• Paket bulanan: <code>$${planUsd.toFixed(2)}/bln</code> (${fmtRp(planRp)})<br>` +
          `• Kurs acuan: <code>$1 = ${fmtRp(rate)}</code><br>` +
          `Klik tombol <strong>Ubah</strong> untuk menyesuaikan harga paket langganan riil atau kurs IDR Anda.`,
      };
    }
    if (key === 'modal') {
      return {
        title: '1. Rumus Modal Asli Langganan',
        html: `Mengukur modal nyata langganan Anda per output proyek/video yang selesai bulan ini:<br><br>` +
          `<code>Modal/Output = Paket Bulanan ÷ Output Selesai Bulan Ini</code><br>` +
          `• Perhitungan: <code>${fmtRp(planRp)} ($${planUsd.toFixed(2)}) ÷ ${outs > 0 ? outs : '1 (acuan minimal)'} output = ${fmtRp(c.modalPerOutputRp || planRp / div)}</code><br>` +
          `• Semakin banyak video selesai dalam sebulan, modal langganan per video semakin murah.`,
      };
    }
    if (key === 'hpp') {
      return {
        title: '2. Rumus HPP Produksi Murni',
        html: `Menghitung nilai token khusus untuk <strong>Pembuatan Output + Revisi Output</strong> pada sesi ini (mengecualikan obrolan umum, tanya-jawab, dan pengembangan sistem):<br><br>` +
          `<code>HPP Murni = Token Pembuatan (${fmtRp(c.breakdown?.videoRp || 0)}) + Token Revisi (${fmtRp(c.breakdown?.revisionRp || 0)})</code><br>` +
          `• Diskusi umum/sistem sebesar <code>${fmtRp(c.breakdown?.chatRp || 0)}</code> sengaja dipisahkan agar HPP video tidak terdistorsi.`,
      };
    }
    if (key === 'commercial') {
      return {
        title: '3. Rumus Acuan Nilai Komersial Penuh',
        html: `Simulasi biaya <em>pay-as-you-go</em> API komersial penuh apabila seluruh token sesi dijalankan tanpa paket langganan dan tanpa penghematan Smart Router:<br><br>` +
          `• Ekuivalen sesi aktual: <code>${fmtRp(c.sessionCostRp || 0)} (${fmtUsd(c.sessionCostUsd || 0)})</code><br>` +
          `• Dihemat oleh Smart Router: <code>${fmtRp(c.sessionSavedRp || 0)} (${c.savedPct || 0}%)</code><br>` +
          `• Total acuan komersial penuh: <code>${fmtRp(c.commercialFullRp || 0)} (${fmtUsd(c.commercialFullUsd || 0)})</code>.`,
      };
    }
    if (key === 'components') {
      return {
        title: 'Rincian Telemetri Token Eksak',
        html: `Sumber akurasi: <strong>${acc.pctExact ?? 100}% log API eksak</strong> (${acc.exactStepsCount || 0} langkah eksak, ${acc.estimatedStepsCount || 0} estimasi).<br><br>` +
          `• Input baru: <code>${fmtTokCompact(tb.newIn || 0)}</code> token<br>` +
          `• Cache read (hemat 90%): <code>${fmtTokCompact(tb.cacheRead || 0)}</code> token<br>` +
          `• Output + Subagent: <code>${fmtTokCompact((tb.out || 0) + (tb.subagentTokens || 0))}</code> token (${tb.mergedChildConvs || 0} subagent).`,
      };
    }
    return {
      title: 'Cara Kerja Smart Model Router (@routellm)',
      html: `Sakelar Router di kanan atas terhubung langsung ke <code>state.json</code> yang dibaca oleh hook <code>PreInvocation</code> sebelum setiap giliran AI dimulai:<br><br>` +
        `• <strong>Lite / Flash</strong>: inspeksi file, JSON VO, katalog SFX, render rutin (~60–85% lebih hemat).<br>` +
        `• <strong>Claude / GPT-OSS</strong>: penyeimbang kuota paralel saat kuota utama padat.<br>` +
        `• <strong>Pro</strong>: arsitektur kreatif utama & audit kualitas.`,
    };
  }

  document.querySelectorAll('.info-ic-btn[data-info]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (!infoPopover || !ipTitle || !ipBody) return;
      const key = btn.dataset.info || 'plan';
      const info = buildInfoPopoverData(key);
      ipTitle.textContent = info.title;
      ipBody.innerHTML = info.html;
      infoPopover.classList.remove('hidden');

      // Viewport-clamped positioning (never clipped by screen edges!)
      const bRect = btn.getBoundingClientRect();
      const pRect = infoPopover.getBoundingClientRect();
      const pw = pRect.width || 290;
      const ph = pRect.height || 170;
      const left = Math.min(window.innerWidth - pw - 10, Math.max(10, bRect.right - pw));
      let top = bRect.bottom + 8;
      if (top + ph > window.innerHeight - 10) {
        top = Math.max(10, bRect.top - ph - 8);
      }
      infoPopover.style.left = `${Math.round(left)}px`;
      infoPopover.style.top = `${Math.round(top)}px`;
    });
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // RENDER UI & ADAPTIVE POLLING ENGINE (MODUL 5.3)
  // ═══════════════════════════════════════════════════════════════════════════
  function renderUI(s) {
    if (!s) return;
    if (s.uiBuildMtime) {
      if (!initialUiBuildMtime) initialUiBuildMtime = s.uiBuildMtime;
      else if (s.uiBuildMtime > initialUiBuildMtime + 500) {
        window.location.reload();
        return;
      }
    }

    if (isCameraDragging) {
      pendingStateDuringDrag = s;
      return;
    }
    latestState = s;

    const badge = document.getElementById('status-badge');
    if (badge) badge.className = `status-badge ${s.status === 'working' ? 'working' : 'standby'}`;
    const stTxt = document.getElementById('status-text');
    if (stTxt) stTxt.textContent = s.statusLabel || 'STANDBY';

    // Session Select
    const curVal = sessionSelect?.value || 'auto';
    const recent = s.recentSessions || [];
    const desired = [['auto', `Auto: ${s.sessionTitle || 'Chat Aktif'}`]].concat(
      recent.map((r) => [r.conversationId, `${r.title} (HPP ${fmtRp(r.pureHppRp ?? r.costRp)})`])
    );
    const sig = desired.map((o) => o[0]).join('|');
    if (sessionSelect && sessionSelect.dataset.sig !== sig) {
      sessionSelect.dataset.sig = sig;
      sessionSelect.innerHTML = desired.map(([v, l]) => `<option value="${escapeHtml(v)}">${escapeHtml(l)}</option>`).join('');
      sessionSelect.value = desired.some(([v]) => v === curVal) ? curVal : 'auto';
    } else if (sessionSelect?.options[0]) {
      sessionSelect.options[0].textContent = `Auto: ${s.sessionTitle || 'Chat Aktif'}`;
    }

    // Smart Router Header State
    if (routerToggle) routerToggle.checked = Boolean(s.routerEnabled);
    if (routerTxt) routerTxt.textContent = s.routerEnabled ? 'ON' : 'OFF';
    if (routerTierPill) {
      routerTierPill.textContent = formatRouterTierShort(s.routerInfo?.activeTier, s.routerEnabled);
    }

    // Smart Non-Spam Notifications
    renderNotifications(s.notifications || []);

    // Honest Cost Metrics
    const c = s.costs || {};
    const usdRate = Math.max(1000, Number(c.usdToIdr) || 16300);
    const planUsd = Number(c.monthlyPlanUsd ?? 19.99);
    const pureHppRp = Number(c.pureHppRp || 0);
    const pureHppUsd = c.pureHppUsd > 0 ? Number(c.pureHppUsd) : pureHppRp / usdRate;
    const modalRp = Number(c.modalPerOutputRp || Math.round((planUsd * usdRate) / Math.max(1, c.completedOutputsMonth || 1)));
    const modalUsd = Number(c.modalPerOutputUsd || planUsd / Math.max(1, c.completedOutputsMonth || 1));
    const commRp = Number(c.commercialFullRp || 0);
    const commUsd = c.commercialFullUsd > 0 ? Number(c.commercialFullUsd) : commRp / usdRate;

    // 3D Office HUD Pills
    const crew = s.studioCrew || DEFAULT_CREW;
    const activeCrewCnt = crew.filter((x) => x.id !== 'orchestrator' && (x.active || x.touched || !/Standby/i.test(x.state))).length;
    const pillSess = document.getElementById('pill-session');
    if (pillSess) pillSess.textContent = `HPP Murni: ${fmtRp(pureHppRp)} (${fmtUsd(pureHppUsd)})`;
    const pillCrew = document.getElementById('pill-crew');
    if (pillCrew) pillCrew.textContent = `👑 Producer + ${activeCrewCnt}/7 Tim · ${s.modelDisplay}`;

    syncAgentsFromState(s);

    // Tab 2: Knowledge Graph & Memory Manager
    const sb = s.secondBrain || {};
    const live = sb.live || {};
    document.getElementById('brain-live-banner')?.classList.toggle('firing', Boolean(live.isFiring));
    const blSum = document.getElementById('brain-live-summary');
    if (blSum) blSum.textContent = live.summary || '◈ Knowledge Graph Siap';
    const sbNodes = document.getElementById('sb-nodes');
    if (sbNodes) sbNodes.textContent = String(sb.stats?.totalNodes || 266);
    const sbSkills = document.getElementById('sb-skills');
    if (sbSkills) sbSkills.textContent = String(sb.stats?.workspaceSkills || 206);
    const sbMems = document.getElementById('sb-memories');
    if (sbMems) sbMems.textContent = String(sb.stats?.memoriesCount || (sb.memories || []).length);

    if (sb.graph) buildBrainLayout(sb);
    if (!activeFtsQuery) renderMemoryCards(sb.memories || []);

    const crewGrid = document.getElementById('crew-status-grid');
    if (crewGrid) {
      crewGrid.innerHTML = crew.map((m) => `
        <div class="crew-item ${m.active ? 'active' : ''}">
          <div class="crew-item-top">
            <span class="crew-name">${escapeHtml(m.name)}</span>
            <span class="crew-state">${escapeHtml(m.state)}</span>
          </div>
          <div class="crew-task">${escapeHtml(m.task)}</div>
          <div class="crew-model">${escapeHtml(m.model)}</div>
        </div>
      `).join('');
    }

    const actCnt = document.getElementById('activity-count');
    if (actCnt) actCnt.textContent = `${(s.recentActions || []).length} langkah`;
    const actList = document.getElementById('activity-list');
    if (actList) {
      actList.innerHTML = (s.recentActions || []).slice(0, 8).map((a) => `
        <li class="activity-item">
          <span class="act-icon">${escapeHtml(a.icon || '⚙️')}</span>
          <div class="act-main">
            <div class="act-label">${escapeHtml(a.label)}</div>
            <div class="act-sub">${escapeHtml(a.tool)} · ${escapeHtml(a.status)}</div>
          </div>
          <span class="act-time">${escapeHtml(fmtTime(a.timestamp))}</span>
        </li>
      `).join('') || '<li class="empty-row">Belum ada aktivitas agent pada sesi ini.</li>';
    }

    const profList = document.getElementById('profile-list');
    if (profList) {
      profList.innerHTML = (sb.profileBullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('') ||
        '<li class="empty-row">Belum ada preferensi tersimpan.</li>';
    }

    // Tab 3: Honest 3-Card Cost Metrics + 1 Horizontal Stacked Bar
    const cpbText = document.getElementById('cpb-text');
    if (cpbText) cpbText.textContent = `Paket: $${planUsd.toFixed(2)}/bln · Kurs: $1 = ${fmtRp(usdRate)}`;
    if (planUsdInput && document.activeElement !== planUsdInput) planUsdInput.value = planUsd.toFixed(2);
    if (rateInput && document.activeElement !== rateInput) rateInput.value = String(usdRate);

    const outsCount = Number(c.completedOutputsMonth || 0);
    const mcModalRp = document.getElementById('mc-modal-rp');
    if (mcModalRp) mcModalRp.textContent = fmtRp(modalRp);
    const mcModalSub = document.getElementById('mc-modal-sub');
    if (mcModalSub) {
      mcModalSub.textContent = outsCount > 0
        ? `${fmtUsd(modalUsd)}/output · ${outsCount} selesai bln ini`
        : `${fmtUsd(planUsd)}/bln · belum ada output bln ini`;
    }

    const hppTotEl = document.getElementById('hpp-session-total');
    if (hppTotEl) hppTotEl.textContent = fmtRp(pureHppRp);
    const hppUsdEl = document.getElementById('hpp-session-usd');
    if (hppUsdEl) {
      const seb = fmtRpSebutan(pureHppRp);
      hppUsdEl.textContent = `${fmtUsd(pureHppUsd)}${seb ? ` (${seb})` : ''} · Buat + Revisi`;
    }

    const mcCommRp = document.getElementById('mc-comm-rp');
    if (mcCommRp) mcCommRp.textContent = fmtRp(commRp);
    const mcCommSub = document.getElementById('mc-comm-sub');
    if (mcCommSub) mcCommSub.textContent = `${fmtUsd(commUsd)} API · Hemat Router ${c.savedPct || 0}%`;

    const acc = c.telemetryAccuracy;
    const forensicBadge = document.getElementById('forensic-badge');
    if (forensicBadge && acc) {
      forensicBadge.textContent = acc.pctExact >= 99
        ? `✓ ${acc.pctExact}% Log Token Eksak`
        : `${acc.pctExact}% Log API (${acc.estimatedStepsCount} est.)`;
    }

    const bd = c.breakdown || { videoRp: 0, revisionRp: 0, chatRp: 0 };
    const sumComp = (bd.videoRp || 0) + (bd.revisionRp || 0) + (bd.chatRp || 0);
    const pVid = sumComp > 0 ? ((bd.videoRp || 0) / sumComp) * 100 : 50;
    const pRev = sumComp > 0 ? ((bd.revisionRp || 0) / sumComp) * 100 : 25;
    const pChat = sumComp > 0 ? Math.max(0, 100 - pVid - pRev) : 25;

    const barVid = document.getElementById('bar-comp-video');
    const barRev = document.getElementById('bar-comp-rev');
    const barChat = document.getElementById('bar-comp-chat');
    if (barVid) barVid.style.width = `${pVid.toFixed(1)}%`;
    if (barRev) barRev.style.width = `${pRev.toFixed(1)}%`;
    if (barChat) barChat.style.width = `${pChat.toFixed(1)}%`;

    const bdVidEl = document.getElementById('bd-video');
    const bdRevEl = document.getElementById('bd-revision');
    const bdChatEl = document.getElementById('bd-chat');
    if (bdVidEl) bdVidEl.textContent = fmtRp(bd.videoRp || 0);
    if (bdRevEl) bdRevEl.textContent = fmtRp(bd.revisionRp || 0);
    if (bdChatEl) bdChatEl.textContent = fmtRp(bd.chatRp || 0);

    // Router & Context Meters
    const tokRead = document.getElementById('tokens-readout');
    if (tokRead) tokRead.textContent = `${fmtTokCompact(c.sessionTokens || 0)} token sesi`;
    const ctxRead = document.getElementById('context-readout');
    if (ctxRead) ctxRead.textContent = `${c.contextWindowPct || 0}%`;
    const ctxBar = document.getElementById('context-bar');
    if (ctxBar) ctxBar.style.width = `${Math.min(100, c.contextWindowPct || 0)}%`;

    const rc = s.routingCounts || { flash_lite: 0, flash: 0, claude_gpt: 0, pro: 0 };
    const totalCalls = (rc.flash_lite || 0) + (rc.flash || 0) + (rc.claude_gpt || 0) + (rc.pro || 0) || 1;
    const distRead = document.getElementById('dist-readout');
    if (distRead) {
      distRead.textContent = `Lite ${rc.flash_lite || 0} · Flash ${rc.flash || 0} · Claude/GPT ${rc.claude_gpt || 0} · Pro ${rc.pro || 0}`;
    }
    const dLite = document.getElementById('dist-lite');
    const dFlash = document.getElementById('dist-flash');
    const dClaude = document.getElementById('dist-claude');
    const dPro = document.getElementById('dist-pro');
    if (dLite) dLite.style.width = `${((rc.flash_lite || 0) / totalCalls) * 100}%`;
    if (dFlash) dFlash.style.width = `${((rc.flash || 0) / totalCalls) * 100}%`;
    if (dClaude) dClaude.style.width = `${((rc.claude_gpt || 0) / totalCalls) * 100}%`;
    if (dPro) dPro.style.width = `${((rc.pro || 0) / totalCalls) * 100}%`;

    // Monthly Project/Session Rows
    const sessListEl = document.getElementById('sessions-cost-list');
    if (sessListEl) {
      sessListEl.innerHTML = recent.map((r) => {
        const hppRowRp = r.pureHppRp ?? r.costRp ?? 0;
        const hppRowUsd = r.pureHppUsd > 0 ? r.pureHppUsd : hppRowRp / usdRate;
        return `
          <button type="button" class="sess-cost-row ${r.conversationId === s.conversationId ? 'active' : ''}" data-conv="${escapeHtml(r.conversationId)}">
            <div class="sess-left">
              <div class="sess-title">${escapeHtml(r.title)}</div>
              <div class="sess-meta">${r.hasOutput ? '✓ Output Selesai · ' : ''}${r.runsCount} perintah · ${r.revisionRuns} revisi · Komersial ${fmtRp(r.costRp)}</div>
            </div>
            <div class="sess-right">
              <span class="sess-rp">${fmtRp(hppRowRp)}</span>
              <span class="sess-sub-money">HPP · ${fmtUsd(hppRowUsd)}</span>
            </div>
          </button>
        `;
      }).join('') || '<div class="empty-row">Belum ada riwayat sesi bulan ini.</div>';

      sessListEl.querySelectorAll('.sess-cost-row').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.conv;
          if (!cid) return;
          sessionMode = cid;
          if (sessionSelect) sessionSelect.value = cid;
          pollState();
        });
      });
    }

    // Per-Command Receipts
    const runsList = Array.isArray(s.runs) ? s.runs : [];
    const runsCountEl = document.getElementById('runs-count');
    if (runsCountEl) runsCountEl.textContent = `${runsList.length} tahap`;
    const recListEl = document.getElementById('receipts-list');
    if (recListEl) {
      recListEl.innerHTML = runsList.map((r) => {
        const recRpVal = r.costRpExact > 0 ? r.costRpExact : r.costRp;
        const recUsdVal = r.actualUsd > 0 ? r.actualUsd : (r.costRp || 0) / usdRate;
        return `
          <div class="receipt-row">
            <div class="rec-left">
              <div class="rec-top">
                <span class="rec-badge">${escapeHtml(r.badge)}</span>
                <span class="rec-time">${escapeHtml(fmtTime(r.timestamp))}</span>
              </div>
              <div class="rec-prompt">${escapeHtml(r.prompt)}</div>
              <div class="rec-meta">${nfNum.format(r.totalTokens)} token${r.subagentCalls ? ` · ${r.subagentCalls} subagent` : ''}</div>
            </div>
            <div class="rec-right">
              <div class="rec-rp">${fmtRp(recRpVal)}</div>
              <div class="rec-usd">${fmtUsd(recUsdVal)}</div>
              ${r.savedRp > 0 ? `<div class="rec-saved">Hemat ${fmtRp(r.savedRp)}</div>` : ''}
            </div>
          </div>
        `;
      }).join('') || '<div class="empty-row">Belum ada tugas pada sesi ini.</div>';
    }

    // Tab 4: Embedded Live Editor (:4173)
    const st4 = s.studio4173 || { online: false, activeQuarter: 'Q4', units: [] };
    if (studioLiveDot) {
      studioLiveDot.classList.toggle('online', Boolean(st4.online));
      studioLiveDot.title = st4.online ? 'Server :4173 Aktif' : 'Server :4173 Standby';
    }
    const qEl = document.getElementById('studio-quarter');
    if (qEl) qEl.textContent = st4.activeQuarter || 'Q4';

    const rawUnits = Array.isArray(studioProjectsCache.items) && studioProjectsCache.items.length
      ? studioProjectsCache.items.map((p) => {
          const matched = (st4.units || []).find((u) => toStudioSlug(u.slug) === toStudioSlug(p.slug));
          return {
            slug: p.name || p.slug,
            studioSlug: toStudioSlug(p.slug),
            tc: p.sogtm?.tc || matched?.tc || '',
            level: p.sogtm?.level || matched?.level || '',
            kb: p.sogtm?.kb || matched?.kb || '',
            lu: p.sogtm?.lu || matched?.lu || '',
            status: p.sogtm?.status || matched?.status || '',
            estimatedCostRp: matched?.estimatedCostRp || 0,
            estimatedCostUsd: matched?.estimatedCostUsd || 0,
          };
        })
      : (st4.units || []).map((u) => ({
          ...u,
          studioSlug: toStudioSlug(u.studioSlug || u.slug),
        }));

    const suCnt = document.getElementById('studio-units-count');
    if (suCnt) suCnt.textContent = String(rawUnits.length);

    if (studioSelect) {
      const unitSig = rawUnits.map((u) => u.studioSlug).join(',');
      if (studioSelect.dataset.sig !== unitSig && rawUnits.length) {
        studioSelect.dataset.sig = unitSig;
        studioSelect.innerHTML = rawUnits.map((u) => {
          const meta = [u.tc, u.kb, u.lu].filter(Boolean).join('·');
          return `<option value="${escapeHtml(u.studioSlug)}">${escapeHtml(u.slug)}${meta ? ` (${escapeHtml(meta)})` : ''}</option>`;
        }).join('');
      }
    }

    const desiredSlug = resolveValidStudioSlug(activeStudioSlug || s.projectSlug, rawUnits);
    activeStudioSlug = desiredSlug;
    if (studioSelect && desiredSlug) studioSelect.value = desiredSlug;

    const unitsList = document.getElementById('studio-units-list');
    if (unitsList) {
      unitsList.innerHTML = rawUnits.map((u) => {
        const uCostRp = Number(u.estimatedCostRp) || 0;
        const uCostUsd = u.estimatedCostUsd > 0 ? u.estimatedCostUsd : uCostRp / usdRate;
        const isCur = u.studioSlug === desiredSlug;
        return `
          <div class="unit-row ${isCur ? 'active' : ''}">
            <div class="unit-left">
              <div class="unit-slug">${escapeHtml(u.slug)}</div>
              <div class="unit-meta">${escapeHtml([u.tc, u.level, u.kb, u.lu, u.status].filter(Boolean).join(' · '))}</div>
            </div>
            <div class="unit-right">
              ${uCostRp > 0 ? `<span class="unit-rp">${fmtRp(uCostRp)}<br><small>${fmtUsd(uCostUsd)}</small></span>` : ''}
              <button type="button" class="mini-btn unit-open-btn" data-slug="${escapeHtml(u.studioSlug)}">Buka</button>
            </div>
          </div>
        `;
      }).join('') || '<div class="empty-row">Belum ada unit pembelajaran ditemukan.</div>';

      unitsList.querySelectorAll('.unit-open-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          studioDrawer?.classList.add('hidden');
          loadStudioProject(btn.dataset.slug, { ensureOnline: true });
        });
      });
    }

    if (activeTab === 'studio') {
      loadStudioProject(desiredSlug, { ensureOnline: false });
    }
  }

  const seenOutboxSeqs = new Set();
  async function processPendingOutbox(items) {
    if (!Array.isArray(items) || !items.length) return;
    for (const item of items) {
      if (!item || !item.prompt || seenOutboxSeqs.has(item.seq)) continue;
      seenOutboxSeqs.add(item.seq);
      const sent = await dispatchPromptToHostAgent(String(item.prompt), item.targetConversationId || '');
      if (sent) {
        await callOffice4173('/__office/outbox-ack', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-SOGTM-Studio': '1' },
          body: JSON.stringify({ seq: item.seq }),
        });
      }
    }
  }

  // Adaptive Background Polling (1.5s working, 4.5s standby, paused when hidden or dragging)
  let pollTimerId = 0;
  let pollInFlight = false;

  function scheduleNextPoll(customDelayMs) {
    clearTimeout(pollTimerId);
    if (document.hidden) return;
    const delay = customDelayMs ?? (latestState?.pollHintMs || (latestState?.status === 'working' ? 1500 : 4500));
    pollTimerId = setTimeout(pollState, delay);
  }

  async function pollState() {
    if (pollInFlight) return;
    if (document.hidden || isCameraDragging) {
      scheduleNextPoll(1800);
      return;
    }
    pollInFlight = true;
    try {
      const params = new URLSearchParams();
      const hostConv = getHostConv();
      if (sessionMode === 'auto') {
        params.set('mode', 'auto');
        if (hostConv) params.set('conversationId', hostConv);
      } else {
        params.set('mode', 'pin');
        params.set('conversationId', sessionMode);
      }
      let data = null;
      const jf = await callOffice4173(`/__office/forensic-state?${params.toString()}`);
      if (jf && jf.forensicVersion >= 5) {
        data = jf;
        if (Array.isArray(jf.pendingOutbox) && jf.pendingOutbox.length) {
          processPendingOutbox(jf.pendingOutbox).catch(() => {});
        }
      }
      if (!data) {
        data = await apiGetJson(`/api/state?${params.toString()}`);
      }
      renderUI(data);
    } catch {} finally {
      pollInFlight = false;
      scheduleNextPoll();
    }
  }

  document.addEventListener('visibilitychange', () => {
    syncStudioIframeSuspension();
    syncAnimationLoops();
    if (!document.hidden) {
      if (activeTab === 'office' && !animEnabled) requestSingle3DRender();
      scheduleNextPoll(120);
    } else {
      clearTimeout(pollTimerId);
    }
  });

  window.addEventListener('resize', () => {
    resize3D();
    resizeBrainCanvas();
    closeInfoPopover();
    if (activeTab === 'office' && !animEnabled) requestSingle3DRender();
  });

  if (THREE && OrbitControls) {
    try {
      init3DScene();
    } catch (err) {
      console.error('3D Studio init error:', err);
    }
  }

  pollState();
})();
