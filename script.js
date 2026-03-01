/* ══════════════════════════════════════════════════════════════
   PORTFOLIO AVANCÉ — script.js
   Modules :
     1. Matrix Canvas (pluie de code binaire)
     2. Hamburger Menu
     3. Typewriter Hero
     4. Scroll Reveal
     5. Skill Bars
     6. Counter Animation
     7. Active Nav Link
     8. Smooth Anchor + offset nav
     9. Chip Tilt 3D (desktop)
   ══════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   1. MATRIX CANVAS — Pluie de caractères binaires / hex
   ───────────────────────────────────────────────────────────── */
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, cols, drops;

  // Caractères : binaire + hex + symboles tech
  const CHARS = '01アイウエオ0123456789ABCDEF<>{}[]//\\!?#$%&*';

  function setup() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const fontSize = 13;
    cols = Math.floor(W / fontSize);
    drops = new Array(cols).fill(1).map(() => Math.random() * -H / fontSize);
    ctx.font = `${fontSize}px "IBM Plex Mono", monospace`;
  }

  function draw() {
    // Fond semi-transparent pour l'effet traîne
    ctx.fillStyle = 'rgba(240, 246, 255, 0.06)';
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < cols; i++) {
      const ch   = CHARS[Math.floor(Math.random() * CHARS.length)];
      const x    = i * 13;
      const y    = drops[i] * 13;
      const age  = drops[i] / (H / 13);

      // Variation de couleur : tête plus lumineuse
      if (drops[i] * 13 < 30) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'; // blanc-orangé pour tête
      } else {
        const alpha = Math.max(0.05, 0.45 - age * 0.4);
        ctx.fillStyle = `rgba(59, 130, 246, ${alpha})`;
      }

      ctx.fillText(ch, x, y);

      // Reset aléatoire de la colonne
      if (y > H && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 0.5;
    }
  }

  let animId;
  function animate() {
    draw();
    animId = requestAnimationFrame(animate);
  }

  // Pause si onglet inactif
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(animId);
    else animate();
  });

  // Resize throttlé
  let rsTimer;
  window.addEventListener('resize', () => {
    clearTimeout(rsTimer);
    rsTimer = setTimeout(setup, 200);
  });

  // Réduire les perfs sur mobile (moins de colonnes = dessin plus rapide)
  // On lance tout de suite
  setup();
  animate();
})();


/* ─────────────────────────────────────────────────────────────
   2. HAMBURGER MENU
   ───────────────────────────────────────────────────────────── */
(function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('nav-menu');
  if (!btn || !menu) return;

  function close() {
    menu.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Ouvrir menu');
  }

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.setAttribute('aria-label', isOpen ? 'Fermer menu' : 'Ouvrir menu');
  });

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('click', e => {
    if (!e.target.closest('nav')) close();
  });
})();


/* ─────────────────────────────────────────────────────────────
   3. TYPEWRITER HERO
   ───────────────────────────────────────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const roles = [
    'Ingénieur Fullstack',
    'Spécialiste IA / ML',
    'Architecte Cloud',
    'Développeur Open Source',
    'Problem Solver',
  ];

  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const cur = roles[ri];
    if (!deleting) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 32 : 72);
  }

  setTimeout(tick, 1800);
})();


/* ─────────────────────────────────────────────────────────────
   4. SCROLL REVEAL
   ───────────────────────────────────────────────────────────── */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Décalage progressif pour les enfants d'une même grille
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const idx = siblings.indexOf(entry.target);
      const delay = Math.min(idx * 90, 400);

      setTimeout(() => entry.target.classList.add('visible'), delay);
    });
  }, { threshold: 0.1 });

  items.forEach(el => obs.observe(el));
})();


/* ─────────────────────────────────────────────────────────────
   5. SKILL BARS
   ───────────────────────────────────────────────────────────── */
(function initSkillBars() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.sbar-fill').forEach(f => {
      if (f.dataset.w) f.style.width = f.dataset.w;
    });
    return;
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const fill = entry.target.querySelector('.sbar-fill');
      if (fill?.dataset.w) {
        setTimeout(() => { fill.style.width = fill.dataset.w; }, 160);
      }
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('.sbar-item').forEach(el => obs.observe(el));
})();


/* ─────────────────────────────────────────────────────────────
   6. COUNTER ANIMATION
   ───────────────────────────────────────────────────────────── */
(function initCounters() {
  if (!('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.querySelectorAll('.count[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        if (isNaN(target)) return;

        let current = 0;
        const step  = target / 40;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target + '+';
            clearInterval(timer);
            return;
          }
          el.textContent = Math.floor(current);
        }, 28);
      });

      obs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.profile-stats').forEach(el => obs.observe(el));
})();


/* ─────────────────────────────────────────────────────────────
   7. ACTIVE NAV LINK ON SCROLL
   ───────────────────────────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item');
  if (!sections.length || !navItems.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(link => {
        const isActive = link.getAttribute('href') === '#' + entry.target.id;
        link.style.color = isActive ? 'var(--orange)' : '';
      });
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
})();


/* ─────────────────────────────────────────────────────────────
   8. SMOOTH ANCHOR avec décalage nav fixe
   ───────────────────────────────────────────────────────────── */
(function initSmoothAnchor() {
  const NAV_H = 64; // hauteur nav en px
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href   = link.getAttribute('href');
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_H;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ─────────────────────────────────────────────────────────────
   9. CHIP TILT 3D (desktop uniquement)
   ───────────────────────────────────────────────────────────── */
(function initChipTilt() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('mousemove', e => {
      const r  = chip.getBoundingClientRect();
      const rx = -((e.clientY - r.top  - r.height / 2) / r.height) * 14;
      const ry =  ((e.clientX - r.left - r.width  / 2) / r.width)  * 14;
      chip.style.transform = `perspective(280px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    });
    chip.addEventListener('mouseleave', () => {
      chip.style.transform = '';
    });
  });
})();


/* ─────────────────────────────────────────────────────────────
   10. NAVBAR SHADOW ON SCROLL
   ───────────────────────────────────────────────────────────── */
(function initNavShadow() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 30
      ? '0 4px 40px rgba(0,0,0,.6)'
      : 'none';
  }, { passive: true });
})();
