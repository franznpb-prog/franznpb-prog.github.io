/* Franz Buduan website: motion and interactions.
   Three motion modes, chosen automatically:
   - "full"    desktop / laptop: every effect.
   - "phone"   touch screens and narrow screens: lighter circuit (fewer lines, few pulses,
               no glow layer), shorter fade-ins. Typing headline and counters stay.
   - "reduced" the visitor turned on Reduce Motion: nothing slides, spins, draws or flows.
               Typing headline, counters and soft opacity fades stay.
   If this file, GSAP or ScrollTrigger fails to load, all content is still visible. */
(() => {
  const mq = q => window.matchMedia(q).matches;
  const reduce = mq('(prefers-reduced-motion: reduce)');
  const phone = mq('(max-width: 759px), (hover: none) and (pointer: coarse)');
  const MODE = reduce ? 'reduced' : phone ? 'phone' : 'full';
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.dataset.motion = MODE;

  /* ---------- Basics ---------- */
  $('#yr').textContent = new Date().getFullYear();
  const menuBtn = $('.menu-btn');
  const links = $('.nav-links');
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  $$('a', links).forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Pause looping animations while the tab is hidden (saves battery) ---------- */
  const setPaused = () => root.classList.toggle('paused', document.hidden);
  document.addEventListener('visibilitychange', setPaused);
  setPaused();

  /* ---------- Gauge ticks around the monogram ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const ticks = $('.ticks');
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const major = i % 5 === 0;
    const r1 = 124, r2 = major ? 138 : 131;
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', 150 + r1 * Math.cos(a)); l.setAttribute('y1', 150 + r1 * Math.sin(a));
    l.setAttribute('x2', 150 + r2 * Math.cos(a)); l.setAttribute('y2', 150 + r2 * Math.sin(a));
    if (major) l.setAttribute('class', 'major');
    ticks.appendChild(l);
  }

  /* ---------- Circuit background ---------- */
  const svg = $('#circuit');
  let traces = [];
  let lastW = 0;

  // Small seeded random so the pattern looks the same on every visit
  function rng(seed) {
    return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }

  function buildCircuit() {
    const W = window.innerWidth;
    // Use the tallest screen height so the iPhone address bar showing/hiding doesn't stretch it
    const H = Math.max(window.innerHeight, document.documentElement.clientHeight);
    lastW = W;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMin slice');
    svg.innerHTML = '';
    traces = [];
    const R = rng(7407);
    const narrow = W < 760;
    const n = MODE === 'full' ? (narrow ? 14 : 26) : (narrow ? 9 : 16);
    const snap = v => Math.round(v / 20) * 20;

    for (let i = 0; i < n; i++) {
      const fromLeft = i % 2 === 0;
      const dir = fromLeft ? 1 : -1;
      let x = fromLeft ? -10 : W + 10;
      let y = snap(H * (0.04 + 0.92 * R()));
      const pts = [[x, y]];
      x += dir * snap(W * (0.08 + 0.22 * R())); pts.push([x, y]);           // run in
      const d = snap((R() - 0.5) * 160) || 40; x += dir * Math.abs(d); y += d; pts.push([x, y]); // 45° bend
      x += dir * snap(W * (0.05 + 0.15 * R())); pts.push([x, y]);           // run on
      if (R() > 0.5) { y += snap((R() - 0.5) * 120) || 20; pts.push([x, y]); } // drop
      const delay = (-R() * 3.2).toFixed(2) + 's';

      const dStr = 'M' + pts.map(p => p.join(',')).join(' L');
      const g = document.createElementNS(NS, 'g');
      const mk = cls => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', dStr); p.setAttribute('class', cls); g.appendChild(p); return p; };
      mk('base');
      const halo = MODE === 'full' ? mk('halo') : null;           // soft glow layer: desktop only
      const lit = mk('lit');
      // Current pulses: every line on desktop, one in three on phones, none with Reduce Motion
      const wantPulse = MODE === 'full' || (MODE === 'phone' && i % 3 === 0);
      if (wantPulse) {
        const pulse = mk('pulse');
        pulse.style.strokeDasharray = '14 386';
        pulse.style.animationDelay = delay;
      }
      const end = pts[pts.length - 1];
      const pad = document.createElementNS(NS, 'circle');
      pad.setAttribute('cx', end[0]); pad.setAttribute('cy', end[1]); pad.setAttribute('r', 3.5); pad.setAttribute('class', 'pad');
      g.appendChild(pad);
      svg.appendChild(g);

      const len = lit.getTotalLength();
      [lit, halo].forEach(p => { if (p) { p.style.strokeDasharray = len; p.style.strokeDashoffset = len; } });
      // Each trace lights up during its own slice of the scroll
      traces.push({ g, lit, halo, len, start: (i / n) * 0.8 - 0.12 });
    }
    updateCircuit(MODE === 'reduced' ? 1 : progress());
  }

  function updateCircuit(p) {
    for (const t of traces) {
      const f = Math.min(1, Math.max(0, (p - t.start) / 0.22));
      const off = t.len * (1 - f);
      t.lit.style.strokeDashoffset = off;
      if (t.halo) t.halo.style.strokeDashoffset = off;
      t.g.classList.toggle('on', f >= 1);
    }
  }

  const progress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  };
  const meter = $('.scroll-meter span');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const p = progress();
      meter.style.width = (p * 100).toFixed(2) + '%';
      if (MODE !== 'reduced') updateCircuit(p);   // Reduce Motion: circuit stays fully lit, no drawing
      ticking = false;
    });
  }
  buildCircuit();
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  let rT;
  window.addEventListener('resize', () => {
    clearTimeout(rT);
    // Rebuild only when the width changes (phones change height while scrolling)
    rT = setTimeout(() => { if (window.innerWidth !== lastW) buildCircuit(); }, 200);
  });

  /* ---------- Typing headline (all modes: it only changes text, nothing moves) ---------- */
  const roles = ['Electrical Engineer', 'Solar PV Designer', 'Load Calculations', 'Industrial Systems'];
  const typed = $('#typed');
  {
    let r = 0, c = roles[0].length, deleting = true;
    const step = () => {
      if (document.hidden) { setTimeout(step, 1000); return; }
      if (deleting) {
        c--;
        if (c <= 0) { deleting = false; r = (r + 1) % roles.length; }
      } else {
        c++;
      }
      typed.textContent = roles[r].slice(0, Math.max(0, c));
      let wait = deleting ? 40 : 80;
      if (!deleting && c >= roles[r].length) { deleting = true; wait = 1800; }
      setTimeout(step, wait);
    };
    setTimeout(step, 2200);
  }

  /* ---------- Counters (all modes, no GSAP needed) ---------- */
  // The page shows the final numbers by default; they only reset to 0 here, right before counting.
  const counters = $$('.count');
  if ('IntersectionObserver' in window && counters.length) {
    const run = el => {
      const to = parseFloat(el.dataset.to);
      const dec = parseInt(el.dataset.dec || '0', 10);
      const dur = MODE === 'full' ? 1800 : 1400;
      const t0 = performance.now();
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = (to * eased).toFixed(dec);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => {
      // Only reset numbers that are still below the fold, so nobody sees a 0 flash
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.textContent = (0).toFixed(parseInt(el.dataset.dec || '0', 10));
      }
      io.observe(el);
    });
  }

  /* ---------- Glass hover glow follows the pointer (mouse only) ---------- */
  if (MODE === 'full' && mq('(hover: hover)')) {
    $$('.glass').forEach(el => el.addEventListener('pointermove', e => {
      const b = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - b.left) + 'px');
      el.style.setProperty('--my', (e.clientY - b.top) + 'px');
    }));
  }

  /* ---------- GSAP: intro, fade-ins, power bus ---------- */
  if (!hasGsap) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  // iPhone / Android: don't recalculate every time the address bar shows or hides
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Per-mode settings
  const S = {
    full:    { lift: 32, dur: 0.85, heroLift: 24, heroDur: 0.9, coreScale: 0.88, arc: true,  bus: true },
    phone:   { lift: 14, dur: 0.5,  heroLift: 12, heroDur: 0.6, coreScale: 1,    arc: true,  bus: true },
    reduced: { lift: 0,  dur: 0.4,  heroLift: 0,  heroDur: 0.5, coreScale: 1,    arc: false, bus: false }
  }[MODE];

  try {
    gsap.from('.hero-text > *', { y: S.heroLift, opacity: 0, duration: S.heroDur, ease: 'power3.out', stagger: MODE === 'full' ? 0.08 : 0.05 });
    gsap.from('.core', { scale: S.coreScale, opacity: 0, duration: S.heroDur + 0.3, ease: 'power3.out', delay: 0.15 });
    if (S.arc) gsap.fromTo('.ring-arc', { strokeDashoffset: 100 }, { strokeDashoffset: 18, duration: MODE === 'full' ? 2.2 : 1.4, ease: 'power2.inOut', delay: 0.3 });

    $$('.reveal').forEach(el => {
      gsap.from(el, {
        y: S.lift, opacity: 0, duration: S.dur, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });

    if (S.bus) {
      gsap.fromTo('.bus-fill', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.bus-wrap', start: 'top 70%', end: 'bottom 70%', scrub: MODE === 'full' ? 0.4 : true }
      });
      $$('.node').forEach(node => {
        node.classList.add('off');
        ScrollTrigger.create({
          trigger: node, start: 'top 70%',
          onEnter: () => node.classList.remove('off'),
          onLeaveBack: () => node.classList.add('off')
        });
      });
    }

    // Fonts and images change the page height after load: re-measure so triggers fire at the right spot
    window.addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  } catch (err) {
    // Something went wrong: show everything rather than leave anything hidden
    gsap.set('.hero-text > *, .core, .reveal', { clearProps: 'all' });
    $$('.node').forEach(n => n.classList.remove('off'));
  }
})();
