window.TL_ICONS={"globe": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" /> </svg>", "flag": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\" /> <line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\" /> </svg>", "trending-up": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" /> <polyline points=\"16 7 22 7 22 13\" /> </svg>", "warehouse": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z\" /> <path d=\"M6 18h12\" /> <path d=\"M6 14h12\" /> <rect width=\"12\" height=\"12\" x=\"6\" y=\"10\" /> </svg>", "badge-check": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\" /> <path d=\"m9 12 2 2 4-4\" /> </svg>", "plane": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\" /> </svg>", "briefcase": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" /> </svg>", "truck": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /> <path d=\"M15 18H9\" /> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" /> <circle cx=\"17\" cy=\"18\" r=\"2\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" /> </svg>"};
/* AYGEN 2026 GENEL SUNUM — deck controller */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const slides = $$('.slide');
  const total = slides.length;
  const fmt = new Intl.NumberFormat('tr-TR');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, cameFrom = -1, busy = false, timers = [];

  /* ---------- scale + mobil mod ---------- */
  const mobileMq = window.matchMedia('(max-width: 900px), (max-height: 500px) and (orientation: landscape)');
  const WIDGETS = [['.orbit', 660], ['.donut-wrap', 500], ['.ai-orb', 480], ['.dr-diagram', 912], ['.ocr-demo', 600], ['.devices', 560]];
  function fitWidgets(scope) {
    const m = root.classList.contains('m');
    WIDGETS.forEach(([sel, w]) => $$(sel, scope || document).forEach(el => {
      if (!m) { el.style.zoom = ''; return; }
      const frame = el.closest('.frame');
      const avail = (frame ? frame.clientWidth : window.innerWidth) - 34;
      el.style.zoom = Math.min(1, avail / w).toFixed(3);
    }));
  }
  function fit() {
    const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    root.style.setProperty('--s', s.toFixed(4));
    root.classList.toggle('m', mobileMq.matches);
    fitWidgets();
  }
  fit();
  window.addEventListener('resize', fit);

  /* ---------- helpers ---------- */
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const every = (fn, ms) => { const t = setInterval(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; };
  const pad = n => String(n).padStart(2, '0');
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function countUp(el, dur = 1600, delay = 250) {
    const target = parseFloat(el.dataset.count);
    const plain = el.hasAttribute('data-plain');
    const prefix = el.dataset.prefix || '';
    const out = v => prefix + (plain ? String(Math.round(v)) : fmt.format(Math.round(v)));
    if (reduce) { el.textContent = out(target); return; }
    const from = plain && target > 1000 ? target - 60 : 0;
    el.textContent = out(from);
    const t0 = performance.now() + delay;
    function step(now) {
      const k = Math.min(1, Math.max(0, (now - t0) / dur));
      el.textContent = out(from + (target - from) * easeOut(k));
      if (k < 1 && slides[cur].contains(el)) requestAnimationFrame(step);
      else el.textContent = out(target);
    }
    requestAnimationFrame(step);
  }

  /* ---------- topbar ---------- */
  const topSection = $('#topSection'), topProgress = $('#topProgress'), topCur = $('#topCur');
  $('#topTotal').textContent = pad(total);
  function updateTop() {
    const s = slides[cur];
    topSection.textContent = s.dataset.chapter === 'Açılış' || s.dataset.chapter === 'Kapanış' || s.dataset.chapter === s.dataset.title ? s.dataset.title : s.dataset.chapter + ' · ' + s.dataset.title;
    topProgress.style.width = ((cur + 1) / total * 100) + '%';
    topCur.textContent = pad(cur + 1);
    $('#prevBtn').disabled = cur === 0;
    $('#nextBtn').disabled = cur === total - 1;
  }

  /* ---------- slide-specific behaviour ---------- */
  const hooks = {
    timeline(slide) {
      const nodes = $$('.tl-node', slide), line = $('.tl-line span', slide), detail = $('#tlDetail');
      let i = 0;
      function show(k) {
        i = k;
        nodes.forEach((n, j) => { n.classList.toggle('cur', j === k); n.classList.toggle('done', j < k); });
        line.style.width = (k / (nodes.length - 1) * 100) + '%';
        const n = nodes[k];
        detail.innerHTML = '<div class="tl-big tl-anim">' + n.dataset.y.replace('–', '<br>–') + '</div><div class="tl-anim"><p class="eyebrow">' + pad(k + 1) + ' / ' + pad(nodes.length) + '</p><h3 style="margin-top:8px">' + n.dataset.t + '</h3><p>' + n.dataset.d + '</p></div><div class="tl-ic tl-anim"><span class="ic" style="width:1em;height:1em">' + (window.TL_ICONS[n.dataset.i] || '') + '</span></div>';
        if (n.dataset.y.length > 4) $('.tl-big', detail).style.fontSize = '74px';
      }
      nodes.forEach((n, j) => n.onclick = () => show(j));
      show(cameFrom > cur ? nodes.length - 1 : 0);
      /* zamanlayıcı yok: ileri/geri tuşları yılları tek tek gezer, sonra slayt değişir */
      slide._step = dir => {
        const j = i + dir;
        if (j < 0 || j >= nodes.length) return false;
        show(j); return true;
      };
    },
    refs(slide) {
      const tabs = $$('.ref-tab', slide), panes = $$('.ref-pane', slide);
      let k = 0, auto = true;
      function show(j) {
        k = j;
        tabs.forEach((t, x) => t.classList.toggle('on', x === j));
        panes.forEach((p, x) => p.classList.toggle('on', x === j));
      }
      tabs.forEach((t, j) => t.onclick = () => { auto = false; show(j); });
      show(0);
      every(() => { if (auto && k < tabs.length - 1) show(k + 1); }, 7000);
      /* ileri/geri tuşları önce sekmeleri gezer, son sekmeden sonra slayt değişir */
      slide._step = dir => {
        const j = k + dir;
        if (j < 0 || j >= tabs.length) return false;
        auto = false; show(j); return true;
      };
    },
    /* iki daire birlikte: 1955'ten bu yana + 1'den 72'ye sayan tecrübe */
    stamp(slide) {
      const st = $('#stamp', slide), num = $('#stampNum', slide), END = 72, DUR = 2800;
      let run = 0;
      const put = v => { num.textContent = Math.max(1, Math.round(v)); st.style.setProperty('--n', v.toFixed(2)); };
      function play() {
        const id = ++run;
        if (reduce) { put(END); return; }
        put(0);
        st.classList.remove('is-year', 'is-link', 'is-done'); st.classList.add('is-wait');
        /* 1) 1955 dairesi gelir ve kalır  2) bağlantı çizilir  3) 72 dairesi gelir ve sayar */
        later(() => { if (id === run) { st.classList.remove('is-wait'); st.classList.add('is-year'); } }, 500);
        later(() => { if (id === run) st.classList.add('is-link'); }, 1700);
        later(() => {
          if (id !== run) return;
          st.classList.remove('is-year', 'is-link');
          const t0 = performance.now();
          (function tick(now) {
            if (id !== run || slides[cur] !== slide) return;
            const k = Math.min(1, Math.max(0, (now - t0) / DUR));
            put(1 + (END - 1) * (1 - Math.pow(1 - k, 2.2)));
            if (k < 1) requestAnimationFrame(tick); else st.classList.add('is-done');
          })(t0);
        }, 2200);
      }
      st.onclick = play;
      play();
    },
    donut(slide) {
      const C = 2 * Math.PI * 160, f = $('#donutF'), m = $('#donutM');
      f.style.strokeDasharray = '0 ' + C; m.style.strokeDasharray = '0 ' + C;
      later(() => {
        f.style.strokeDasharray = (0.43 * C - 8) + ' ' + C;
        m.style.strokeDasharray = (0.57 * C - 8) + ' ' + C;
        m.style.strokeDashoffset = -(0.43 * C);
      }, 60);
    },
    ai(slide) {
      const caps = $$('.ai-cap', slide), sats = $$('.sat', slide);
      let k = -1;
      const step = () => { k = (k + 1) % 4; caps.forEach((c, j) => c.classList.toggle('on', j === k)); sats.forEach((c, j) => c.classList.toggle('on', j === k)); };
      later(step, 900); every(step, 2600);
      caps.forEach((c, j) => c.onmouseenter = () => { k = j - 1; step(); });
    },
    ocr(slide) {
      const st = $$('.ocr-step', slide);
      let k = -1;
      const step = () => { k = (k + 1) % st.length; st.forEach((c, j) => c.classList.toggle('on', j === k)); };
      later(step, 700); every(step, 2200);
    }
  };
  function hookFor(slide) {
    if (slide.querySelector('#timeline')) return 'timeline';
    if (slide.querySelector('#refTabs')) return 'refs';
    if (slide.querySelector('#stamp')) return 'stamp';
    if (slide.querySelector('#donutF')) return 'donut';
    if (slide.querySelector('#aiGrid')) return 'ai';
    if (slide.querySelector('#ocrGrid')) return 'ocr';
    return null;
  }

  /* orbit layout */
  (function () {
    const nodes = $$('#orbit .node');
    nodes.forEach((n, k) => {
      const a = (-90 + k * 360 / nodes.length) * Math.PI / 180;
      n.style.left = (330 + 262 * Math.cos(a)) + 'px';
      n.style.top = (330 + 262 * Math.sin(a)) + 'px';
    });
  })();

  /* ---------- navigation ---------- */
  function enter(i) {
    const s = slides[i];
    const fr = $('.frame', s); if (fr) fr.scrollTop = 0;
    if (root.classList.contains('m')) $$('.loc-panel,.map-panel', s).forEach(p => p.classList.remove('collapsed'));
    fitWidgets(s);
    $$('[data-count]', s).forEach(el => countUp(el));
    const h = hookFor(s);
    if (h) hooks[h](s);
  }
  function commit(i, prev, instant) {
    slides.forEach((s, j) => { s.classList.toggle('is-active', j === i); s.classList.toggle('is-before', j < i); });
    cur = i; cameFrom = prev;
    updateTop();
    clearTimers();
    enter(i);
    try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('deck:change', { detail: { index: i, prev, instant: !!instant, slide: slides[i], prevSlide: slides[prev] } }));
  }
  const curtain = $('#curtain');
  function go(i, opts = {}) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === cur || busy) return;
    const prev = cur;
    const a = slides[prev], b = slides[i];
    const chapterChange = a.dataset.chapter !== b.dataset.chapter && !opts.instant && !reduce;
    if (chapterChange) {
      busy = true;
      $('#cNo').textContent = b.dataset.no === '00' ? 'AYGEN 2026' : b.dataset.no === '06' ? 'AYGEN 2026' : 'BÖLÜM ' + b.dataset.no;
      $('#cName').textContent = b.dataset.chapter;
      $('#cSub').textContent = b.dataset.title === b.dataset.chapter ? '' : b.dataset.title;
      curtain.classList.toggle('back', i < prev);
      curtain.classList.remove('run'); void curtain.offsetWidth; curtain.classList.add('run');
      document.body.classList.add('no-anim');
      setTimeout(() => { commit(i, prev); requestAnimationFrame(() => document.body.classList.remove('no-anim')); }, 450);
      setTimeout(() => { curtain.classList.remove('run'); busy = false; }, 1100);
    } else {
      commit(i, prev, opts.instant);
    }
  }
  const stepIn = d => { const s = slides[cur]; return !busy && typeof s._step === 'function' && s._step(d); };
  const next = () => { if (!stepIn(1)) go(cur + 1); }, prevS = () => { if (!stepIn(-1)) go(cur - 1); };
  const idx = id => slides.findIndex(s => s.id === id);
  const locIdx = key => slides.findIndex(s => s.dataset.loc === key);

  $('#nextBtn').onclick = next;
  $('#prevBtn').onclick = prevS;
  $('#homeBtn').onclick = () => go(0);
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-next],[data-goto],[data-goto-index]');
    if (!t) return;
    if (t.hasAttribute('data-next')) next();
    else if (t.dataset.goto) go(idx(t.dataset.goto));
    else go(parseInt(t.dataset.gotoIndex, 10));
  });

  /* ---------- fullscreen ---------- */
  function fs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen && document.exitFullscreen();
  }
  $('#fsBtn').onclick = fs;

  /* ---------- overview ---------- */
  const ov = $('#overview'), ovGrid = $('#ovGrid');
  (function buildOv() {
    const groups = [];
    slides.forEach((s, i) => {
      const ch = s.dataset.chapter === 'Kapanış' ? 'Etik ve Güvence' : s.dataset.chapter;
      let g = groups.find(x => x.ch === ch);
      if (!g) { g = { ch, no: s.dataset.no, items: [] }; groups.push(g); }
      g.items.push({ i, t: s.dataset.title });
    });
    ovGrid.innerHTML = groups.map(g => '<div class="ov-col"><h4>' + (g.no === '00' ? 'Açılış' : g.no + ' · ' + g.ch) + '</h4>' + g.items.map(it => '<button class="ov-item" data-ov="' + it.i + '"><b>' + pad(it.i + 1) + '</b>' + it.t + '</button>').join('') + '</div>').join('');
    ovGrid.addEventListener('click', e => { const b = e.target.closest('[data-ov]'); if (b) { closeOv(); go(+b.dataset.ov, { instant: true }); } });
  })();
  function openOv() { $$('.ov-item', ov).forEach(b => b.classList.toggle('cur', +b.dataset.ov === cur)); ov.classList.add('open'); }
  function closeOv() { ov.classList.remove('open'); }
  $('#ovBtn').onclick = () => ov.classList.contains('open') ? closeOv() : openOv();
  $('#ovClose').onclick = closeOv;

  /* ---------- lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbList = [], lbK = 0;
  function lbShow(k) {
    lbK = (k + lbList.length) % lbList.length;
    const it = lbList[lbK];
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
    lbImg.src = it.src; lbCap.textContent = it.cap || '';
    $('#lbPrev').style.display = $('#lbNext').style.display = lbList.length > 1 ? '' : 'none';
  }
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (!z || z.disabled) return;
    const g = z.dataset.group;
    const items = g ? $$('[data-zoom][data-group="' + g + '"]', z.closest('.slide') || document) : [z];
    lbList = items.map(x => ({ src: x.dataset.zoom, cap: x.dataset.cap }));
    lb.classList.add('open');
    lbShow(Math.max(0, items.indexOf(z)));
  });
  const lbClose = () => lb.classList.remove('open');
  $('#lbClose').onclick = lbClose;
  $('#lbPrev').onclick = () => lbShow(lbK - 1);
  $('#lbNext').onclick = () => lbShow(lbK + 1);
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', e => {
    if (e.target.matches('input,textarea')) return;
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') lbClose();
      else if (e.key === 'ArrowRight') lbShow(lbK + 1);
      else if (e.key === 'ArrowLeft') lbShow(lbK - 1);
      e.preventDefault(); return;
    }
    if (ov.classList.contains('open') && e.key === 'Escape') { closeOv(); return; }
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter': if (e.key === 'Enter' && e.target.closest('button')) return; e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': case 'Backspace': e.preventDefault(); prevS(); break;
      case 'Home': go(0); break;
      case 'End': go(total - 1); break;
      case 'f': case 'F': fs(); break;
      case 'o': case 'O': ov.classList.contains('open') ? closeOv() : openOv(); break;
    }
  });

  /* ---------- dokunmatik: kaydırarak geçiş + mobil lokasyon paneli ---------- */
  let tX = null, tY = 0, tT = 0;
  document.addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || e.target.closest('canvas,.stage3d,.tl-wrap,.ref-tabs,.loc-rail,.lightbox,.overview')) { tX = null; return; }
    tX = e.touches[0].clientX; tY = e.touches[0].clientY; tT = Date.now();
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tX === null || lb.classList.contains('open') || ov.classList.contains('open')) return;
    const dx = e.changedTouches[0].clientX - tX, dy = e.changedTouches[0].clientY - tY;
    tX = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - tT < 800) dx < 0 ? next() : prevS();
  }, { passive: true });
  document.addEventListener('click', e => {
    if (!root.classList.contains('m')) return;
    const h = e.target.closest('.loc-head, .map-panel > h2');
    if (h) h.closest('.loc-panel,.map-panel').classList.toggle('collapsed');
  });

  /* ---------- cursor aura ---------- */
  const aura = $('#aura');
  window.addEventListener('pointermove', e => { aura.style.left = e.clientX + 'px'; aura.style.top = e.clientY + 'px'; }, { passive: true });

  /* ---------- location rail ---------- */
  const rail = $('#locRail');
  const locSlides = slides.filter(s => s.dataset.loc);
  const short = { map: 'Harita', istanbul: 'İstanbul', golcuk: 'Gölcük Ofis', supplier: 'SupplierPark', depo: 'Depolama', tir1: 'Tır Parkı I', tir2: 'Tır Parkı II', eskisehir: 'Eskişehir', romania: 'Romanya' };
  rail.innerHTML = locSlides.map(s => '<button data-rail="' + s.dataset.loc + '"' + (s.dataset.loc === 'romania' ? ' class="ro"' : '') + '>' + short[s.dataset.loc] + '</button>').join('');
  rail.addEventListener('click', e => { const b = e.target.closest('[data-rail]'); if (b) go(locIdx(b.dataset.rail)); });
  window.addEventListener('deck:change', e => {
    const s = e.detail.slide;
    rail.classList.toggle('on', !!s.dataset.loc);
    $$('button', rail).forEach(b => b.classList.toggle('on', b.dataset.rail === s.dataset.loc));
  });

  /* ---------- public API ---------- */
  window.Deck = { go, next, prev: prevS, get index() { return cur; }, slides, goLoc: key => go(locIdx(key)), locIdx };

  /* ---------- start ---------- */
  const start = Math.max(0, Math.min(total - 1, (parseInt((location.hash || '').slice(1), 10) || 1) - 1));
  slides.forEach(s => s.classList.remove('is-active'));
  document.body.classList.add('no-anim');
  cur = -1;
  const boot = () => requestAnimationFrame(() => {
    cur = start === 0 ? 1 : 0; // ensure commit runs
    commit(start, start);
    requestAnimationFrame(() => document.body.classList.remove('no-anim'));
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
