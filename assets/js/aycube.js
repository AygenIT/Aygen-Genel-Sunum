/* AYCUBE slaytı (Ford Güncel Sunum'dan): giriş sahnesi + tek slaytta 3 adım.
 * İleri/geri önce adımları gezer (slide._step, deck.js), sonra slayt değişir.
 * deck.js'ten önce yüklenir ki ilk deck:change olayını yakalasın. */
(() => {
  const slide = document.querySelector('.slide-aycube');
  if (!slide) return;
  const stage = slide.querySelector('#aycStage');
  const counter = slide.querySelector('#aycServiceCount');
  const stepButtons = [...slide.querySelectorAll('.ayc-steps [data-go]')];
  const myIndex = [...document.querySelectorAll('.slide')].indexOf(slide);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const MAX = 3, INTRO_MS = 2300;
  let step = 0, timers = [], introTimer = 0, countFrame = 0;

  const scene = document.createElement('section');
  scene.className = 'xp-chapter-transition';
  scene.hidden = true;
  scene.setAttribute('aria-hidden', 'true');
  scene.style.cssText = '--xp-accent:#6a4fd6;--xp-wash:#e6f6fb';
  scene.innerHTML = '<div class="xp-chapter-ambient"><i></i><i></i><i></i></div><div class="xp-chapter-shell"><h2 class="xp-chapter-title">AYCUBE</h2><div class="xp-chapter-visual"><div class="xp-aycube-scene"><i></i><i></i><img src="assets/img/brand/aycube.png" alt=""></div></div></div>';
  document.querySelector('#app').appendChild(scene);

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };

  function fit() {
    const w = slide.clientWidth || innerWidth, h = slide.clientHeight || innerHeight;
    const top = 78, bottom = 66;
    const s = Math.max(0.2, Math.min((w - 40) / 1600, (h - top - bottom) / 900));
    // zoom'lu öğede left/top da zoom ile çarpılır; bu yüzden s'ye bölünür.
    stage.style.setProperty('--ayc-s', s.toFixed(4));
    stage.style.setProperty('--ayc-x', ((w - 1600 * s) / 2 / s).toFixed(2) + 'px');
    stage.style.setProperty('--ayc-y', ((top + (h - top - bottom - 900 * s) / 2) / s).toFixed(2) + 'px');
  }

  function countUp() {
    cancelAnimationFrame(countFrame);
    if (reduced.matches) { counter.textContent = '29'; return; }
    const start = performance.now(), dur = 1300, delay = 450;
    counter.textContent = '0';
    const tick = now => {
      const t = Math.min(1, Math.max(0, (now - start - delay) / dur));
      counter.textContent = String(Math.round(29 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) countFrame = requestAnimationFrame(tick);
    };
    countFrame = requestAnimationFrame(tick);
  }

  function setStep(n) {
    const prev = step;
    step = n;
    if (prev === 0 && n > 0) {
      stage.classList.add('is-intro');
      clearTimeout(introTimer);
      introTimer = setTimeout(() => stage.classList.remove('is-intro'), 1600);
    }
    stage.dataset.step = String(n);
    stage.scrollTop = 0;
    stepButtons.forEach(b => {
      const k = Number(b.dataset.go);
      b.classList.toggle('is-current', k === n);
      b.classList.toggle('is-done', k < n);
      b.setAttribute('aria-current', k === n ? 'step' : 'false');
    });
    if (n === 2 && prev !== 2) countUp();
  }

  function hideScene(now) {
    if (scene.hidden) return;
    const done = () => { scene.hidden = true; scene.classList.remove('is-playing', 'is-leaving'); };
    if (now) done(); else { scene.classList.add('is-leaving'); later(done, 250); }
  }
  function endIntro() { clear(); hideScene(); setStep(1); }

  slide._step = dir => {
    if (step === 0) { if (dir > 0) { endIntro(); return true; } return false; } // giriş sırasında ileri = girişi geç
    const n = step + dir;
    if (n < 1 || n > MAX) return false;
    setStep(n);
    return true;
  };

  window.addEventListener('deck:change', e => {
    const { index, prev, instant } = e.detail;
    clear(); hideScene(true); setStep(0);
    if (index !== myIndex) return;
    fit();
    if (prev > myIndex) { later(() => setStep(MAX), 120); return; } // geri dönüşte son adım
    if (instant || reduced.matches) { later(() => setStep(1), 120); return; }
    scene.hidden = false;
    void scene.offsetWidth;
    scene.classList.add('is-playing');
    later(endIntro, INTRO_MS);
  });

  stepButtons.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); clear(); hideScene(true); setStep(Number(b.dataset.go)); }));
  stage.addEventListener('click', e => {
    if (e.target.closest('button,a') || document.documentElement.classList.contains('m')) return;
    if (step > 0) document.querySelector('#nextBtn').click();
  });

  addEventListener('resize', fit);
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(slide);
  fit();
})();
