// ink-fx.js — Saha Defteri mürekkep efektleri.
// 1) .ink-dust kapları: arka planda yavaşça gezinen mürekkep tozları.
// 2) Damla fırlaması: seçili öğelere hover'da küçük mürekkep damlaları saçılır.
// 3) İletişim bölümünde e-posta adresine akan ince çizgiler.
// Hareket azaltma tercihinde efektler devre dışıdır.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- gezen mürekkep tozları -------------------------------------------- */

function spawnDust() {
  document.querySelectorAll('.ink-dust').forEach((host) => {
    const count = 14;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      const size = (2 + Math.random() * 3).toFixed(1);
      dot.style.cssText = [
        `left:${(Math.random() * 100).toFixed(2)}%`,
        `top:${(Math.random() * 100).toFixed(2)}%`,
        `width:${size}px`,
        `height:${size}px`,
        `--dx:${(Math.random() * 90 - 45).toFixed(0)}px`,
        `--dy:${(Math.random() * 80 - 40).toFixed(0)}px`,
        `--dur:${(9 + Math.random() * 10).toFixed(1)}s`,
        `--delay:${(-Math.random() * 12).toFixed(1)}s`,
      ].join(';');
      if (Math.random() < 0.2) dot.classList.add('is-marker');
      host.appendChild(dot);
    }
  });
}

/* --- hover'da damla fırlaması ------------------------------------------- */

const BURST_SELECTOR = [
  '.hero__profile',
  '#rag-toggle',
  '.nav__hr',
  '.hr-btn',
  '.project-tabs__button',
  '.conversation__email',
  '.exp-nav__arrow',
  '.exp-dot',
  '.practice__tags span',
].join(', ');

const COLORS = ['#2547c0', '#2547c0', '#2547c0', '#ffd84d', '#0f7a5c'];
const COOLDOWN_MS = 700;
const lastBurst = new WeakMap();

function burstAt(x, y, count = 8, spread = 34, sizeBase = 3) {
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'ink-burst-dot';
    const size = sizeBase + Math.random() * 4;
    dot.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${COLORS[(Math.random() * COLORS.length) | 0]};`;
    document.body.appendChild(dot);

    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.9;
    const dist = 22 + Math.random() * spread;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 10; // hafif yukarı eğilim: damla gibi
    dot
      .animate(
        [
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.95 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.25)`, opacity: 0 },
        ],
        { duration: 480 + Math.random() * 320, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' }
      )
      .addEventListener('finish', () => dot.remove());
  }
}

function wireBursts() {
  document.addEventListener('pointerover', (event) => {
    const el = event.target.closest(BURST_SELECTOR);
    if (!el) return;
    const now = performance.now();
    if (now - (lastBurst.get(el) || 0) < COOLDOWN_MS) return;
    lastBurst.set(el, now);
    burstAt(event.clientX, event.clientY);
  });
}

/* The drawn circle around Can follows a nearby pointer like a pen in hand. */
function wireCircle() {
  const mark = document.querySelector('.hero .circled');
  const hero = document.querySelector('.hero');
  if (!mark || !hero) return;

  let frame = 0;
  let lastEvent = null;
  const reset = () => {
    mark.classList.remove('is-tracing');
    mark.style.removeProperty('--circle-x');
    mark.style.removeProperty('--circle-y');
    mark.style.removeProperty('--circle-tilt');
    mark.style.removeProperty('--trace-offset');
  };

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    lastEvent = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = mark.getBoundingClientRect();
      const dx = lastEvent.clientX - (rect.left + rect.width / 2);
      const dy = lastEvent.clientY - (rect.top + rect.height / 2);
      const nx = dx / (rect.width * .68);
      const ny = dy / (rect.height * .85);
      if (Math.hypot(nx, ny) > 1.7) { reset(); return; }

      const angle = Math.atan2(ny, nx);
      mark.classList.add('is-tracing');
      mark.style.setProperty('--circle-x', `${Math.max(-6, Math.min(6, dx * .035)).toFixed(1)}px`);
      mark.style.setProperty('--circle-y', `${Math.max(-5, Math.min(5, dy * .045)).toFixed(1)}px`);
      mark.style.setProperty('--circle-tilt', `${Math.max(-4, Math.min(4, dx * .025)).toFixed(1)}deg`);
      mark.style.setProperty('--pen-left', `${(50 + 57 * Math.cos(angle)).toFixed(1)}%`);
      mark.style.setProperty('--pen-top', `${(50 + 48 * Math.sin(angle)).toFixed(1)}%`);
      mark.style.setProperty('--pen-angle', `${(angle * 180 / Math.PI + 90).toFixed(0)}deg`);
      mark.style.setProperty('--trace-offset', `${(-(angle + Math.PI) / (Math.PI * 2) * 100).toFixed(1)}`);
    });
  });
  hero.addEventListener('pointerleave', reset);
}

/* --- postal ink currents: two banks of hand-drawn lines meet at the address --- */

function wireInkCurrent() {
  return; // sadeleştirme: iletişim bölümündeki mürekkep akışı kaldırıldı
  const section = document.querySelector('.conversation');
  const emailEl = section?.querySelector('.conversation__email');
  if (!section || !emailEl) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'ink-current';
  canvas.setAttribute('aria-hidden', 'true');
  section.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rightCount = 22;
  const leftCount = 10;
  const tokens = {
    'right-3': ['compass', .16],
    'right-10': ['envelope', .38],
    'right-17': ['paperclip', .69],
    'left-2': ['key', .1],
    'left-7': ['pencil', .54],
  };
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let width = 0;
  let height = 0;
  let active = false;
  let emphasized = false;
  let frame = 0;

  function resize() {
    const rect = section.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function address() {
    const mail = emailEl.getBoundingClientRect();
    const area = section.getBoundingClientRect();
    return {
      x: mail.left - area.left + mail.width * .5,
      y: mail.top - area.top + mail.height * .5,
    };
  }

  function bezier(a, b, c, d, t) {
    const u = 1 - t;
    return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  }

  function drawToken(kind, x, y, angle, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1.2, 1.2);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#f7f8f6';
    ctx.strokeStyle = '#2547a0';
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (kind === 'envelope') {
      ctx.rect(-10, -6, 20, 12); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(0, 1); ctx.lineTo(10, -6); ctx.stroke();
    } else if (kind === 'compass') {
      ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, 4); ctx.lineTo(2, -5); ctx.lineTo(3, 2); ctx.closePath(); ctx.fillStyle = '#2547a0'; ctx.fill();
    } else if (kind === 'paperclip') {
      ctx.moveTo(-7, 2); ctx.bezierCurveTo(-10, -7, 3, -9, 5, -4);
      ctx.bezierCurveTo(8, 2, -1, 8, -4, 3); ctx.bezierCurveTo(-6, -1, 0, -5, 2, -2); ctx.stroke();
    } else if (kind === 'key') {
      ctx.arc(-5, 0, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(9, 0); ctx.lineTo(9, 4); ctx.moveTo(5, 0); ctx.lineTo(5, 3); ctx.stroke();
    } else if (kind === 'pencil') {
      ctx.moveTo(-9, -3); ctx.lineTo(6, -3); ctx.lineTo(10, 0); ctx.lineTo(6, 3); ctx.lineTo(-9, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(6, -3); ctx.lineTo(6, 3); ctx.moveTo(-6, -3); ctx.lineTo(-6, 3); ctx.stroke();
    }
    ctx.restore();
  }

  function draw(now) {
    if (!active) return;
    ctx.clearRect(0, 0, width, height);
    pointer.x += (pointer.targetX - pointer.x) * .055;
    pointer.y += (pointer.targetY - pointer.y) * .055;
    const destination = address();

    for (const side of ['right', 'left']) {
      if (side === 'left' && width < 720) continue;
      const count = side === 'right' ? rightCount : leftCount;
      for (let i = 0; i < count; i += 1) {
        const lane = i / (count - 1);
        const wave = Math.sin(now * .00032 + i * .71);
        const startX = side === 'right' ? width + 28 : -28;
        const startY = side === 'right' ? height * (.12 + lane * .77) : destination.y + (lane - .5) * height * .48;
        const endX = destination.x + Math.sin(i * 1.7) * (emphasized ? 10 : side === 'right' ? 35 : 11);
        const endY = destination.y + (i - count / 2) * (emphasized ? 1.1 : side === 'right' ? 3.2 : 2.1);
        const c1x = side === 'right' ? width * .77 + pointer.x * 20 : destination.x * .22 + pointer.x * 12;
        const c1y = startY + wave * 19 + pointer.y * 26;
        const c2x = side === 'right' ? destination.x + width * .18 + pointer.x * 16 : destination.x * .75 + pointer.x * 10;
        const c2y = destination.y + (lane - .5) * height * (side === 'right' ? .6 : .22) + wave * 12;
        const alpha = (i % 5 === 0 ? .23 : .11) * (emphasized ? 1.45 : 1);

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, endX, endY);
        ctx.strokeStyle = 'rgba(38, 75, 95, ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = i % 5 === 0 ? 1.5 : .8;
        ctx.stroke();

        const progress = (now * .00009 + i * .071) % 1;
        const next = Math.min(1, progress + .035);
        ctx.beginPath();
        ctx.moveTo(bezier(startX, c1x, c2x, endX, progress), bezier(startY, c1y, c2y, endY, progress));
        ctx.lineTo(bezier(startX, c1x, c2x, endX, next), bezier(startY, c1y, c2y, endY, next));
        ctx.strokeStyle = 'rgba(37, 71, 150, ' + (emphasized ? .62 : .36) + ')';
        ctx.lineWidth = i % 4 === 0 ? 2.1 : 1.3;
        ctx.stroke();

        const token = tokens[`${side}-${i}`];
        if (token) {
          const t = (now * .000052 + token[1]) % 1;
          const x = bezier(startX, c1x, c2x, endX, t);
          const y = bezier(startY, c1y, c2y, endY, t);
          const ahead = Math.min(.999, t + .008);
          const tilt = Math.atan2(bezier(startY, c1y, c2y, endY, ahead) - y, bezier(startX, c1x, c2x, endX, ahead) - x);
          drawToken(token[0], x, y, tilt, Math.min(1, t * 8, (1 - t) * 8));
        }
      }
    }

    if (emphasized) {
      ctx.beginPath();
      ctx.ellipse(destination.x, destination.y, 64, 22, -.08, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(37, 71, 150, .24)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    frame = requestAnimationFrame(draw);
  }

  section.addEventListener('pointermove', event => {
    const rect = section.getBoundingClientRect();
    pointer.targetX = ((event.clientX - rect.left) / rect.width - .5) * 2;
    pointer.targetY = ((event.clientY - rect.top) / rect.height - .5) * 2;
  });
  section.addEventListener('pointerleave', () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
  });
  emailEl.addEventListener('pointerenter', () => { emphasized = true; });
  emailEl.addEventListener('pointerleave', () => { emphasized = false; });
  emailEl.addEventListener('focus', () => { emphasized = true; });
  emailEl.addEventListener('blur', () => { emphasized = false; });

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !active) {
      active = true;
      resize();
      frame = requestAnimationFrame(draw);
    } else if (!entry.isIntersecting && active) {
      active = false;
      cancelAnimationFrame(frame);
    }
  }, { threshold: .12 });
  observer.observe(section);
  window.addEventListener('resize', () => { if (active) resize(); });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { if (active) resize(); }).observe(section);
  }
}

/* Reference notes are linked by a moving, hand-drawn correspondence thread. */
function wireReferenceThreads() {
  const section = document.querySelector('.references');
  const cards = [...(section?.querySelectorAll('.reference-card') || [])];
  if (!section || cards.length < 2) return;

  section.classList.add('has-motion');
  cards.forEach((card, i) => card.style.setProperty('--ref-order', i));
  const canvas = document.createElement('canvas');
  canvas.className = 'references__thread';
  canvas.setAttribute('aria-hidden', 'true');
  section.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { section.classList.remove('has-motion'); return; }
  let width = 0;
  let height = 0;
  let active = false;
  let hover = -1;
  let frame = 0;

  function resize() {
    const box = section.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = box.width; height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(now) {
    if (!active) return;
    ctx.clearRect(0, 0, width, height);
    const root = section.getBoundingClientRect();
    const vertical = window.innerWidth < 760;
    const anchors = cards.map(card => {
      const r = card.getBoundingClientRect();
      return { x: r.left - root.left + (vertical ? 19 : r.width / 2), y: r.top - root.top + (vertical ? r.height / 2 : 2) };
    });

    for (let i = 0; i < anchors.length - 1; i += 1) {
      const a = anchors[i];
      const b = anchors[i + 1];
      const cx = vertical ? Math.min(a.x, b.x) - 28 : (a.x + b.x) / 2;
      const cy = vertical ? (a.y + b.y) / 2 : Math.min(a.y, b.y) - 29 - Math.sin(now * .00035 + i) * 3;
      const lit = hover === i || hover === i + 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cx, cy, b.x, b.y);
      ctx.strokeStyle = `rgba(37,71,150,${lit ? .62 : .32})`;
      ctx.lineWidth = lit ? 1.7 : 1.1;
      ctx.stroke();
      const t = (now * .00009 + i * .21) % 1;
      const u = 1 - t;
      const x = u * u * a.x + 2 * u * t * cx + t * t * b.x;
      const y = u * u * a.y + 2 * u * t * cy + t * t * b.y;
      ctx.beginPath(); ctx.arc(x, y, lit ? 3.5 : 2.3, 0, Math.PI * 2);
      ctx.fillStyle = lit ? '#2547c0' : '#718aa6';
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  }

  cards.forEach((card, i) => {
    card.addEventListener('pointerenter', () => { hover = i; });
    card.addEventListener('pointerleave', () => { hover = -1; });
  });
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      section.classList.add('is-in-view');
      if (!active) { active = true; resize(); frame = requestAnimationFrame(draw); }
    } else if (active) { active = false; cancelAnimationFrame(frame); }
  }, { threshold: .12 });
  io.observe(section);
  window.addEventListener('resize', () => { if (active) resize(); });
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (active) resize(); }).observe(section);
}

/* --- görünüme girince çizilen mürekkep öğeleri (.ink-draw, .ink-swipe) --- */

function wireInkReveal() {
  const els = document.querySelectorAll('.ink-draw, .ink-swipe');
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inked');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.55 }
  );
  els.forEach((el) => io.observe(el));
}

if (!reduced) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      spawnDust();
      wireBursts();
      wireCircle();
      wireInkReveal();
      wireInkCurrent();
      wireReferenceThreads();
    });
  } else {
    spawnDust();
    wireBursts();
    wireCircle();
    wireInkReveal();
    wireInkCurrent();
    wireReferenceThreads();
  }
}
