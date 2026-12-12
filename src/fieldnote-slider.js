// Three field photographs in a vertical filing cabinet; no autoplay.
function initFieldnoteSlider() {
  const root = document.querySelector('.exp-fieldnote-slider');
  if (!root) return;

  const slides = [...root.querySelectorAll('[data-fieldnote]')];
  const count = root.querySelector('.exp-fieldnote-slider__count');
  const stage = root.querySelector('.exp-fieldnote-slider__stage');
  const names = ['TEKNOFEST', 'Turkcell', 'GFAST'];
  let current = -1;
  let pointerStartY = null;
  let touchStartY = null;
  let touchGestureCaptured = false;
  let lastStep = -Infinity;
  let wheelAccumulator = 0;
  let lastWheelEvent = 0;
  let lastDrag = 0;

  function show(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => {
      slide.hidden = Math.abs(i - current) > 1;
      slide.classList.toggle('is-active', i === current);
      slide.classList.toggle('is-before', i === current - 1);
      slide.classList.toggle('is-after', i === current + 1);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    if (count) count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')} · ${names[current]}`;
  }

  root.addEventListener('keydown', event => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1));
  });

  function galleryInScrollGate() {
    if (!stage) return false;
    const bounds = stage.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;
    const stageCenter = (bounds.top + bounds.bottom) / 2;
    const centerTolerance = Math.min(64, window.innerHeight * .08);
    return Math.abs(stageCenter - viewportCenter) <= centerTolerance &&
      bounds.left < window.innerWidth && bounds.right > 0;
  }

  // Let the page bring the gallery to the viewport center before wheel gestures
  // change photos, including when the pointer is already over the gallery.
  document.addEventListener('wheel', event => {
    if (event.target instanceof Element && event.target.closest('.rag-world')) return;
    if (!galleryInScrollGate()) {
      wheelAccumulator = 0;
      return;
    }
    if (event.deltaY === 0 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
    const direction = Math.sign(event.deltaY);
    const now = performance.now();
    const atEnd = (direction < 0 && current === 0) || (direction > 0 && current === slides.length - 1);
    // Finish the card motion before handing the next gesture back to page scroll.
    if (atEnd && now - lastStep >= 900) return;
    event.preventDefault();
    event.lenisStopPropagation = true;
    window.dispatchEvent(new CustomEvent('fieldnote:pin', { detail: { stage } }));
    if (atEnd || now - lastStep < 900) return;
    if (now - lastWheelEvent > 240 || Math.sign(wheelAccumulator) !== direction) wheelAccumulator = 0;
    lastWheelEvent = now;
    wheelAccumulator += event.deltaY;
    if (Math.abs(wheelAccumulator) < 35) return;
    wheelAccumulator = 0;
    lastStep = now;
    show(current + direction);
  }, { capture: true, passive: false });

  stage?.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStartY = event.clientY;
    stage.classList.add('is-grabbing');
    stage.setPointerCapture(event.pointerId);
  });
  stage?.addEventListener('pointerup', event => {
    if (pointerStartY === null) return;
    const distance = event.clientY - pointerStartY;
    pointerStartY = null;
    stage.classList.remove('is-grabbing');
    if (Math.abs(distance) > 55) {
      lastDrag = performance.now();
      lastStep = lastDrag;
      show(current + (distance < 0 ? 1 : -1));
    }
  });
  stage?.addEventListener('pointercancel', () => { pointerStartY = null; stage.classList.remove('is-grabbing'); });
  stage?.addEventListener('dragstart', event => event.preventDefault());
  stage?.addEventListener('click', event => {
    if (performance.now() - lastDrag < 260) return;
    const slide = event.target.closest('[data-fieldnote]');
    if (slide && !slide.classList.contains('is-active')) {
      lastStep = performance.now();
      show(Number(slide.dataset.fieldnote));
    }
  });
  stage?.addEventListener('touchstart', event => {
    touchGestureCaptured = galleryInScrollGate();
    touchStartY = touchGestureCaptured ? event.touches[0]?.clientY ?? null : null;
  }, { passive: true });
  stage?.addEventListener('touchmove', event => {
    if (!touchGestureCaptured || touchStartY === null) return;
    const distance = touchStartY - event.touches[0].clientY;
    if (Math.abs(distance) < 2) return;
    const direction = Math.sign(distance);
    const atEnd = (direction < 0 && current === 0) || (direction > 0 && current === slides.length - 1);
    if (atEnd && performance.now() - lastStep >= 900) return;
    event.preventDefault();
    event.lenisStopPropagation = true;
    window.dispatchEvent(new CustomEvent('fieldnote:pin', { detail: { stage } }));
  }, { passive: false });
  stage?.addEventListener('touchend', event => {
    if (!touchGestureCaptured || touchStartY === null) return;
    const distance = event.changedTouches[0].clientY - touchStartY;
    touchStartY = null;
    touchGestureCaptured = false;
    if (Math.abs(distance) > 55) {
      const direction = distance < 0 ? 1 : -1;
      if (current + direction >= 0 && current + direction < slides.length) {
        lastStep = performance.now();
        show(current + direction);
      }
    }
  }, { passive: true });
  stage?.addEventListener('touchcancel', () => { touchStartY = null; touchGestureCaptured = false; });
  show(0);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFieldnoteSlider);
else initFieldnoteSlider();
