/* ── SCROLL PROGRESS BAR ── */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = Math.min(pct, 100) + '%';
}, { passive: true });

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── HAMBURGER / MOBILE MENU ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ── ACTIVE NAV + DOT NAV HIGHLIGHT ── */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-links a[href^="#"]');
const dotItems   = document.querySelectorAll('.dot-nav-item');

function highlightNav() {
  let current = '';
  sections.forEach(s => { if (window.scrollY + 130 >= s.offsetTop) current = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  dotItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', highlightNav, { passive: true });
highlightNav();

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

/* ── TIMELINE STAGGER ── */
const timelineObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 120);
      timelineObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.timeline-item').forEach(el => timelineObs.observe(el));

/* ── TYPEWRITER / ROTATING ROLES ── */
const roles = ['Business Analyst', 'Forward Deployment Eng.', 'Data Analytics', 'Digital Strategist'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const twEl = document.getElementById('typewriter');

function typeWriter() {
  if (!twEl) return;
  const current = roles[roleIndex];
  twEl.textContent = isDeleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);

  let delay = isDeleting ? 50 : 90;
  if (!isDeleting && charIndex > current.length) { delay = 1600; isDeleting = true; }
  else if (isDeleting && charIndex < 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; charIndex = 0; delay = 300; }
  setTimeout(typeWriter, delay);
}
setTimeout(typeWriter, 1200);

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width  / 2) * 0.3;
    const y = (e.clientY - rect.top  - rect.height / 2) * 0.3;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* ── PROJECT CARD 3D TILT ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.45s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease, border-color 0.3s ease';
  });
});

/* ── STAT COUNTER ANIMATION ── */
function animateCounter(el, target, suffix) {
  let start = 0;
  const dur = 1400;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const raw = el.textContent.trim();
        const suffix = raw.replace(/[0-9]/g, '');
        const val = parseInt(raw);
        animateCounter(el, val, suffix);
      });
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObs.observe(heroStats);

/* ── HERO ORB PARALLAX ── */
const hero = document.getElementById('hero');
if (hero) {
  hero.addEventListener('mousemove', e => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const o1 = hero.querySelector('.orb-1');
    const o2 = hero.querySelector('.orb-2');
    if (o1) o1.style.transform = `translate(${x * 35}px, ${y * 35}px)`;
    if (o2) o2.style.transform = `translate(${-x * 25}px, ${-y * 25}px)`;
  });
}

/* ── BACK TO TOP ── */
const btt = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  btt && btt.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
btt && btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
