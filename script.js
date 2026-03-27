// ============================================================
// Ken Portfolio — script.js
// ============================================================

// ---------- Navbar scroll ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---------- Intersection Observer for animations ----------
const observerOptions = { threshold: 0.15 };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.1}s`;
  observer.observe(el);
});

// Observe milestone cards
document.querySelectorAll('.milestone-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.07}s`;
  observer.observe(el);
});

// Observe fade-up elements
document.querySelectorAll('.fade-up').forEach(el => {
  observer.observe(el);
});

// ---------- Smooth active nav link ----------
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));

// ---------- Count-up animation for hero stats ----------
function countUp(el, target, duration = 1500, suffix = '') {
  const start = performance.now();
  const isFloat = String(target).includes('.');
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = isFloat
      ? (target * ease).toFixed(1)
      : Math.floor(target * ease);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(update);
}

// Trigger count-up when hero is visible
const heroStats = document.querySelectorAll('.stat-num');
let counted = false;
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    const data = [
      { el: heroStats[0], val: 2.2, suffix: '萬' },
      { el: heroStats[1], val: 30, suffix: '+' },
      { el: heroStats[2], val: 50, suffix: '+' },
      { el: heroStats[3], val: 20, suffix: '+' },
    ];
    data.forEach(({ el, val, suffix }) => {
      if (el) countUp(el, val, 1800, suffix);
    });
  }
}, { threshold: 0.5 });

const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);
