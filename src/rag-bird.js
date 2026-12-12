// AXIOM's illustrated crane. Its movement follows the conversation.

const REST_BOUNDS = { xMin: 10, xMax: 90, yMin: 10, yMax: 44 };
const ATTENTIVE_BOUNDS = { xMin: 38, xMax: 62, yMin: 20, yMax: 34 };

// Üç katman, üç ayrı transform sorumluluğu (birbirine karışmasın diye):
// .rag-bird (dış) konum (left/top) taşır; .rag-bird__mood ruh hali jestini
// (flourish/flinch) CSS animasyonuyla oynar; .rag-bird__art yön/yatışı
// (facing/bank) JS'ten inline transform ile alır. Üçü de aynı elemanda
// olsaydı animasyon ile inline stil birbirinin üstüne yazardı.
const BIRD_SVG = `
  <div class="rag-bird__mood">
    <div class="rag-bird__art">
      <svg viewBox="0 0 300 220" aria-hidden="true">
        <defs>
          <linearGradient id="axiom-crane-ink" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stop-color="#182c35"/><stop offset="0.52" stop-color="#31515b"/><stop offset="1" stop-color="#69818a"/>
          </linearGradient>
          <linearGradient id="axiom-crane-paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f8f1df"/><stop offset="1" stop-color="#b9c4bb"/>
          </linearGradient>
        </defs>
        <g class="rag-bird__wing rag-bird__wing--rear">
          <path d="M141 99 C104 55 80 20 28 8 C50 30 63 50 81 66 C50 51 33 49 8 44 C38 73 73 98 115 109Z" fill="url(#axiom-crane-ink)"/>
          <path d="M18 46 C58 67 90 82 126 103 M34 12 C68 42 86 64 120 101 M55 28 C82 52 98 76 126 101" fill="none" stroke="#b1b1a0" stroke-width="2" opacity=".55"/>
          <path d="M20 45 L5 37 M34 54 L16 54 M43 62 L23 66 M52 69 L32 77" fill="none" stroke="#203942" stroke-width="3" stroke-linecap="round"/>
        </g>
        <path d="M111 123 C85 131 58 145 32 171 C72 164 98 155 126 138Z" fill="#263b43"/>
        <path d="M103 126 C75 140 55 149 37 167 M115 132 C83 143 66 151 48 163" fill="none" stroke="#c4d3cd" stroke-width="2" opacity=".6"/>
        <path class="rag-bird__body" d="M108 105 C128 85 165 89 187 105 C200 114 197 136 181 145 C158 158 124 151 109 135 C101 126 100 113 108 105Z" fill="url(#axiom-crane-paper)" stroke="#203942" stroke-width="3"/>
        <path d="M111 112 C129 102 162 103 179 113 C162 118 149 128 131 142 C115 136 107 128 111 112Z" fill="#5a7375" opacity=".45"/>
        <g class="rag-bird__wing rag-bird__wing--front">
          <path d="M137 111 C116 71 126 37 150 6 C152 42 165 62 184 81 C206 103 235 114 283 99 C264 122 224 139 189 137 C164 137 149 127 137 111Z" fill="url(#axiom-crane-ink)" stroke="#1d333a" stroke-width="3"/>
          <path d="M152 12 C143 54 155 84 185 112 C211 132 249 120 278 104 M160 52 C175 83 190 101 216 112 M176 81 C194 102 216 112 246 111" fill="none" stroke="#d9d8c3" stroke-width="2" opacity=".7"/>
          <path d="M185 114 C216 132 252 126 273 108 M174 121 C199 145 233 140 257 121" fill="none" stroke="#142d35" stroke-width="3" opacity=".75"/>
        </g>
        <path d="M176 113 C194 103 197 83 204 64 C210 47 230 40 246 50 C252 54 250 63 240 66 C226 64 221 72 217 85 C213 108 207 126 185 139" fill="none" stroke="#203942" stroke-width="19" stroke-linecap="round"/>
        <path d="M177 112 C194 102 199 81 205 63 C213 48 229 44 244 52" fill="none" stroke="#e6e0cd" stroke-width="11" stroke-linecap="round"/>
        <path d="M239 49 C245 48 248 42 248 36 C256 43 255 52 250 56Z" fill="#66898a"/>
        <path d="M247 55 L281 61 L246 63Z" fill="#809b9c" stroke="#263a3b" stroke-width="2"/>
        <circle cx="240" cy="56" r="2.5" fill="#172b30"/>
        <path class="rag-bird__legs" d="M124 146 C115 168 109 184 94 209 M139 149 C132 174 135 188 121 214" fill="none" stroke="#567176" stroke-width="3" stroke-linecap="round"/>
        <path d="M93 209 l-9 7 M93 209 l5 8 M121 214 l-8 5" fill="none" stroke="#567176" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>
  </div>
  <div class="rag-bird__note" aria-hidden="true"></div>`;

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }

export function createBird(stage, { reduced }) {
  const el = document.createElement("div");
  el.className = "rag-bird";
  el.dataset.mood = "sleeping";
  el.innerHTML = BIRD_SVG;
  stage.appendChild(el);

  const art = el.querySelector(".rag-bird__art");
  const moodLayer = el.querySelector(".rag-bird__mood");
  const note = el.querySelector(".rag-bird__note");
  const world = stage.parentElement;

  let x = 50;
  let y = 26;
  let mood = "sleeping";
  let flightTimer = null;
  let pauseTimer = null;
  let noteTimer = null;
  let noteRevealTimer = null;
  const pointer = { x: 50, y: 30, active: false };

  function face(dx, dy) {
    const facing = dx >= 0 ? 1 : -1;
    const bank = clamp(dy * 0.9, -14, 14) * facing;
    art.style.transform = `scaleX(${facing}) rotate(${bank}deg)`;
  }

  function place(px, py, duration) {
    face(px - x, py - y);
    x = px;
    y = py;
    if (reduced) {
      el.style.transition = "none";
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;
      return;
    }
    el.style.transition = `left ${duration}s cubic-bezier(0.45,0,0.2,1), top ${duration}s cubic-bezier(0.45,0,0.2,1)`;
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    el.classList.add("is-flying");
    clearTimeout(flightTimer);
    flightTimer = setTimeout(() => {
      el.classList.remove("is-flying");
      art.style.transform = art.style.transform.replace(/rotate\([^)]*\)/, "rotate(0deg)");
      scheduleNext();
    }, duration * 1000);
  }

  // Fareye çok yakınsa %60 ihtimalle ürkekçe uzaklaşır, %40 meraklanıp yaklaşır.
  function pickWaypoint(bounds) {
    let px = bounds.xMin + Math.random() * (bounds.xMax - bounds.xMin);
    let py = bounds.yMin + Math.random() * (bounds.yMax - bounds.yMin);
    if (pointer.active && dist(pointer.x, pointer.y, x, y) < 22) {
      const flee = Math.random() < 0.6;
      px = flee ? x - (pointer.x - x) : pointer.x + (Math.random() * 10 - 5);
      py = flee ? y - (pointer.y - y) : pointer.y + (Math.random() * 6 - 3);
    }
    return { px: clamp(px, bounds.xMin, bounds.xMax), py: clamp(py, bounds.yMin, bounds.yMax) };
  }

  function scheduleNext() {
    if (reduced || mood === "sleeping") return;
    clearTimeout(pauseTimer);
    const isAlert = mood === "listening" || mood === "thinking";
    const pause = mood === "thinking" ? 350 + Math.random() * 450 : 1600 + Math.random() * 2600;
    pauseTimer = setTimeout(() => {
      if (mood === "sleeping") return;
      const bounds = isAlert ? ATTENTIVE_BOUNDS : REST_BOUNDS;
      const { px, py } = pickWaypoint(bounds);
      const duration = mood === "thinking" ? 0.85 + Math.random() * 0.55 : clamp(dist(px, py, x, y) / 22, 1.4, 3.2);
      place(px, py, duration);
    }, pause);
  }

  function setMood(next) {
    if (mood === "sleeping") return; // uyanmadan tepki alamaz
    if (next !== "idle") note.classList.remove("is-visible");
    clearTimeout(pauseTimer);
    clearTimeout(flightTimer);

    if (next === "pleased" || next === "uneasy") {
      const cls = next === "pleased" ? "rag-bird--flourish" : "rag-bird--flinch";
      moodLayer.classList.add(cls);
      setTimeout(() => moodLayer.classList.remove(cls), 650);
      mood = "idle";
    } else {
      mood = next;
    }
    el.dataset.mood = mood;
    scheduleNext();
  }

  function wake(firstEntrance) {
    mood = "idle";
    el.dataset.mood = "idle";
    if (firstEntrance) {
      note.textContent = document.documentElement.lang === "en"
        ? "I'm AXIOM. Ask me about Can's work."
        : "Ben AXIOM. Can'ın çalışmalarını sorabilirsin.";
      clearTimeout(noteRevealTimer);
      clearTimeout(noteTimer);
      noteRevealTimer = setTimeout(() => note.classList.add("is-visible"), reduced ? 0 : 1700);
      noteTimer = setTimeout(() => note.classList.remove("is-visible"), 9500);
    }
    if (firstEntrance) {
      x = -15;
      y = 22;
      el.style.transition = "none";
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;
      art.style.transform = "scaleX(1) rotate(-4deg)";
      if (reduced) { place(50, 24, 0); return; }
      requestAnimationFrame(() => place(50, 24, 1.6));
    } else {
      scheduleNext();
    }
  }

  function sleep() {
    mood = "sleeping";
    el.dataset.mood = "sleeping";
    clearTimeout(flightTimer);
    clearTimeout(pauseTimer);
    clearTimeout(noteTimer);
    clearTimeout(noteRevealTimer);
    note.classList.remove("is-visible");
    el.classList.remove("is-flying");
  }

  world.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    if (!r.width) return;
    pointer.x = ((e.clientX - r.left) / r.width) * 100;
    pointer.y = ((e.clientY - r.top) / r.height) * 100;
    pointer.active = true;
  });
  world.addEventListener("pointerleave", () => { pointer.active = false; });

  return { setMood, wake, sleep };
}
