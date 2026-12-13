// Lightweight interactive expanding photo gallery — zero wheel/scroll hijacking.
function initFieldnoteGallery() {
  const root = document.querySelector('.exp-fieldnote-slider');
  if (!root) return;

  const slides = [...root.querySelectorAll('[data-fieldnote]')];
  const meta = root.querySelector('.exp-fieldnote-slider__meta');
  const names = ['TEKNOFEST', 'Burun3D · 3.\'lük', 'BSMT · 2.\'lik', 'Turkcell', 'GFAST'];
  if (!slides.length) return;

  // Build crisp pill selector buttons
  let pills = [];
  if (meta) {
    meta.innerHTML = '';
    const nav = document.createElement('div');
    nav.className = 'fieldnote-pills';
    nav.setAttribute('role', 'tablist');
    nav.setAttribute('aria-label', 'Saha fotoğrafları');
    pills = slides.map((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fieldnote-pill';
      btn.setAttribute('role', 'tab');
      btn.textContent = `${String(i + 1).padStart(2, '0')} · ${names[i] || `Fotoğraf ${i + 1}`}`;
      btn.addEventListener('click', () => activate(i));
      nav.appendChild(btn);
      return btn;
    });
    meta.appendChild(nav);
  }

  let current = 0;

  function activate(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.hidden = false;
      slide.classList.toggle('is-active', active);
      slide.classList.remove('is-before', 'is-after');
      slide.setAttribute('aria-expanded', String(active));
      slide.removeAttribute('aria-hidden');
    });
    pills.forEach((pill, i) => {
      const active = i === current;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });
  }

  slides.forEach((slide, i) => {
    slide.hidden = false;
    slide.tabIndex = 0;
    slide.addEventListener('click', () => activate(i));
    slide.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover) and (min-width: 861px)').matches) activate(i);
    });
    slide.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(i); }
      if (e.key === 'ArrowRight') { e.preventDefault(); activate(i + 1); slides[(i + 1) % slides.length].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); activate(i - 1); slides[(i - 1 + slides.length) % slides.length].focus(); }
    });
  });

  activate(0);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFieldnoteGallery);
else initFieldnoteGallery();
