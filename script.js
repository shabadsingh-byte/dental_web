document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Crosshair cursor-follow, confined to the hero section, desktop/hover-capable only
const crosshair = document.getElementById('crosshair');
const hero = document.querySelector('.hero');
const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (hasHover && hero && crosshair) {
  const chH = crosshair.querySelector('.ch-h');
  const chV = crosshair.querySelector('.ch-v');

  hero.addEventListener('mousemove', (e) => {
    crosshair.classList.add('on');
    chH.style.top = e.clientY + 'px';
    chV.style.left = e.clientX + 'px';
  });
  hero.addEventListener('mouseleave', () => crosshair.classList.remove('on'));
}

// Re-trigger the arch draw-on animation if it scrolls back into view
const archPath = document.getElementById('archPath');
if (archPath && 'IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        archPath.style.animation = 'none';
        // force reflow to restart animation
        void archPath.offsetWidth;
        archPath.style.animation = '';
      }
    });
  }, { threshold: 0.3 });
  obs.observe(archPath);
}
