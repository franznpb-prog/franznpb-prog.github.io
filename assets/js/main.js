/* Franz Buduan website: motion and interactions.
   - Circuit background that "energizes" as you scroll
   - Power bus + section nodes, scroll reveals, counters (GSAP + ScrollTrigger)
   - Typing headline, mobile menu, glass hover glow
   If GSAP fails to load or the visitor prefers reduced motion, all content stays visible and static. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Basics ---------- */
  document.documentElement.classList.remove('no-js');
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
  const setPaused = () => document.documentElement.classList.toggle('paused', document.hidden);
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
    const W = window.innerWidth, H = window.innerHeight;
    lastW = W;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = '';
    traces = [];
    const R = rng(7407);
    const n = W < 760 ? 14 : 26;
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

      const dStr = 'M' + pts.map(p => p.join(',')).join(' L');
      const g = document.createElementNS(NS, 'g');
      const mk = cls => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', dStr); p.setAttribute('class', cls); g.appendChild(p); return p; };
      mk('base');
      const halo = mk('halo');
      const lit = mk('lit');
      const pulse = mk('pulse');
      const end = pts[pts.length - 1];
      const pad = document.createElementNS(NS, 'circle');
      pad.setAttribute('cx', end[0]); pad.setAttribute('cy', end[1]); pad.setAttribute('r', 3.5); pad.setAttribute('class', 'pad');
      g.appendChild(pad);
      svg.appendChild(g);

      const len = lit.getTotalLength();
      [lit, halo].forEach(p => { p.style.strokeDasharray = len; p.style.strokeDashoffset = len; });
      pulse.style.strokeDasharray = '14 386';
      pulse.style.animationDelay = (-R() * 3.2).toFixed(2) + 's';
      // Each trace lights up during its own slice of the scroll
      traces.push({ g, lit, halo, len, start: (i / n) * 0.8 - 0.12 });
    }
    updateCircuit(reduce ? 1 : progress());
  }

  function updateCircuit(p) {
    for (const t of traces) {
      const f = Math.min(1, Math.max(0, (p - t.start) / 0.22));
      const off = t.len * (1 - f);
      t.lit.style.strokeDashoffset = off;
      t.halo.style.strokeDashoffset = off;
      t.g.classList.toggle('on', f >= 1);
    }
  }

  const progress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? window.scrollY / max : 1;
  };
  const meter = $('.scroll-meter span');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const p = progress();
      meter.style.width = (p * 100).toFixed(2) + '%';
      if (!reduce) updateCircuit(p);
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

  /* ---------- Typing headline ---------- */
  const roles = ['Electrical Engineer', 'Solar PV Designer', 'Load Calculations', 'Industrial Systems'];
  const typed = $('#typed');
  if (!reduce) {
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

  /* ---------- Glass hover glow follows the pointer ---------- */
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.glass').forEach(el => el.addEventListener('pointermove', e => {
      const b = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - b.left) + 'px');
      el.style.setProperty('--my', (e.clientY - b.top) + 'px');
    }));
  }

  /* ---------- GSAP: intro, reveals, power bus, counters ---------- */
  if (!hasGsap || reduce) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-text > *', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 });
  gsap.from('.core', { scale: 0.88, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.2 });
  gsap.fromTo('.ring-arc', { strokeDashoffset: 100 }, { strokeDashoffset: 18, duration: 2.2, ease: 'power2.inOut', delay: 0.4 });

  $$('.reveal').forEach(el => {
    gsap.from(el, {
      y: 32, opacity: 0, duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });

  gsap.fromTo('.bus-fill', { scaleY: 0 }, {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '.bus-wrap', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 }
  });
  $$('.node').forEach(node => {
    node.classList.add('off');
    ScrollTrigger.create({
      trigger: node, start: 'top 70%',
      onEnter: () => node.classList.remove('off'),
      onLeaveBack: () => node.classList.add('off')
    });
  });

  $$('.count').forEach(el => {
    const to = parseFloat(el.dataset.to);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: to, duration: 1.8, ease: 'power2.out',
      onUpdate: () => { el.textContent = o.v.toFixed(dec); },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });
})();
