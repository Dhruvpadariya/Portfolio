/* ── LENIS SMOOTH SCROLL (slow + silky) ── */
const lenis = new Lenis({
  duration: 1.8,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.85,
});
function lenisRaf(time) { lenis.raf(time); requestAnimationFrame(lenisRaf); }
requestAnimationFrame(lenisRaf);


const preloader = document.getElementById('preloader');
const preNum    = document.getElementById('preNum');
document.body.classList.add('loading');
let count = 0;
const preInt = setInterval(() => {
  count += Math.floor(Math.random() * 4) + 1;
  if (count >= 100) { count = 100; clearInterval(preInt); setTimeout(endLoad, 300); }
  if (preNum) preNum.textContent = count.toString().padStart(3, '0');
}, 20);
function endLoad() {
  if (preloader) preloader.classList.add('done');
  document.body.classList.remove('loading');
  document.body.classList.add('loaded');
  initWordReveals();
}

/* ── WORD REVEAL ── */
function initWordReveals() {
  document.querySelectorAll('.sec-display, .contact-display').forEach(el => {
    el.innerHTML = el.innerHTML.replace(/(<[^>]+>)|([^<\s][^<]*)/g, (match, tag, text) => {
      if (tag) return tag;
      return text.split(/\s+/).filter(Boolean).map(w =>
        `<span class="word-wrap"><span class="word-inner">${w}</span></span>`
      ).join(' ');
    });
    el.querySelectorAll('.word-inner').forEach((w, i) => {
      w.style.setProperty('--wd', `${i * 0.09}s`);
    });
  });
  const wordObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.word-inner').forEach(w => w.classList.add('up'));
        wordObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.sec-display, .contact-display').forEach(el => wordObs.observe(el));
}

/* ── NAV CLONE (text slide hover) ── */
document.querySelectorAll('.nav-links a').forEach(a => {
  const nl = a.querySelector('.nl');
  if (!nl) return;
  const clone = document.createElement('span');
  clone.className = 'nl-clone';
  clone.textContent = nl.textContent;
  a.appendChild(clone);
});

/* ── CUSTOM CURSOR — translate3d only, zero layout thrash ── */
const curDot  = document.getElementById('curDot');
const curRing = document.getElementById('curRing');
let mx = -200, my = -200, rx = -200, ry = -200;
let isHovering = false;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

document.querySelectorAll('a, button, .proj-item, .cert-item').forEach(el => {
  el.addEventListener('mouseenter', () => { isHovering = true;  }, { passive: true });
  el.addEventListener('mouseleave', () => { isHovering = false; }, { passive: true });
});

(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  const rOff = isHovering ? 26 : 17;
  const rSize = isHovering ? '52px' : '34px';
  if (curDot)  curDot.style.transform  = `translate3d(${mx - 4}px,${my - 4}px,0)`;
  if (curRing) {
    curRing.style.transform = `translate3d(${rx - rOff}px,${ry - rOff}px,0)`;
    curRing.style.width = curRing.style.height = rSize;
  }
  requestAnimationFrame(animCursor);
})();

/* ── PROGRESS BAR ── */
const progressBar = document.getElementById('progress-bar');
lenis.on('scroll', ({ scroll, limit }) => {
  if (progressBar) progressBar.style.width = (scroll / limit * 100) + '%';
});

/* ── SMOOTH ANCHOR SCROLLING via Lenis ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { duration: 1.6 });
  });
});

/* ── CACHE SECTION OFFSETS — no getBoundingClientRect in scroll handler ── */
let sectionOffsets = [];
function cacheSections() {
  sectionOffsets = Array.from(document.querySelectorAll('section[id]')).map(s => ({
    id: s.id,
    top: s.offsetTop,
    bottom: s.offsetTop + s.offsetHeight
  }));
}
cacheSections();
window.addEventListener('resize', cacheSections, { passive: true });

/* ── SINGLE SCROLL HANDLER — nav, dots, back-to-top ── */
const navbar   = document.getElementById('navbar');
const btt      = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const dotItems = document.querySelectorAll('.dot-nav-item');
const darkIds  = new Set(['experience', 'projects', 'contact']);

lenis.on('scroll', ({ scroll }) => {
  const sy = scroll;

  navbar.classList.toggle('scrolled', sy > 40);
  if (btt) btt.classList.toggle('visible', sy > 500);

  let current = '', isDark = false;
  sectionOffsets.forEach(({ id, top, bottom }) => {
    if (sy + 120 >= top) current = id;
    if (sy + 68 >= top && sy + 68 < bottom && darkIds.has(id)) isDark = true;
  });

  isDark ? navbar.setAttribute('data-dark', '') : navbar.removeAttribute('data-dark');

  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  dotItems.forEach(a => {
    const active = a.getAttribute('href') === `#${current}`;
    a.classList.toggle('active', active);
    const dot = a.querySelector('.dot');
    if (dot) dot.style.background = active ? '#C4501A' : (isDark ? 'rgba(234,230,220,0.35)' : '');
  });
});


/* ── HAMBURGER ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger && hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ── SCROLL REVEAL ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── CARD SPOTLIGHT GLOW ── */
document.querySelectorAll('.proj-item').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top)  + 'px');
  }, { passive: true });
});

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.hcta, .contact-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width  / 2) * 0.25;
    const y = (e.clientY - r.top  - r.height / 2) * 0.25;
    btn.style.transform = `translate3d(${x}px,${y}px,0)`;
  }, { passive: true });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* ── BACK TO TOP ── */
btt && btt.addEventListener('click', () => lenis.scrollTo(0, { duration: 1.8 }));

/* ── HERO CANVAS — animated ambient orbs ── */
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Orb definitions — warm rust, amber, dark brown tones
  const orbs = [
    { x: 0.18, y: 0.55, r: 0.42, color: [196, 80,  26],  speed: 0.00018, phase: 0    },
    { x: 0.72, y: 0.30, r: 0.50, color: [42,  31,  20],   speed: 0.00013, phase: 1.8  },
    { x: 0.50, y: 0.75, r: 0.38, color: [196, 80,  26],  speed: 0.00022, phase: 3.2  },
    { x: 0.85, y: 0.65, r: 0.44, color: [180, 120, 40],  speed: 0.00016, phase: 0.9  },
    { x: 0.25, y: 0.20, r: 0.36, color: [100, 50,  20],  speed: 0.00020, phase: 2.4  },
  ];

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    orbs.forEach(o => {
      // Slow organic drift using two sine waves per axis
      const px = (o.x + Math.sin(t * o.speed       + o.phase) * 0.18
                       + Math.cos(t * o.speed * 0.6 + o.phase) * 0.08) * W;
      const py = (o.y + Math.cos(t * o.speed       + o.phase) * 0.18
                       + Math.sin(t * o.speed * 0.7 + o.phase) * 0.09) * H;
      const radius = o.r * Math.max(W, H) * 0.65;
      const [r, g, b] = o.color;

      const grd = ctx.createRadialGradient(px, py, 0, px, py, radius);
      grd.addColorStop(0,   `rgba(${r},${g},${b},0.90)`);
      grd.addColorStop(0.4, `rgba(${r},${g},${b},0.55)`);
      grd.addColorStop(1,   `rgba(${r},${g},${b},0)`);

      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  let start = null;
  function loop(ts) {
    if (!start) start = ts;
    draw(ts - start);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

