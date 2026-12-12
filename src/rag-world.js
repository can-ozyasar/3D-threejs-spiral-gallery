// AXIOM portal: an illustrated archive landscape, entered directly from the FAB.
// The chat form is shared with the rest of the site.

import { on, ChatEvent } from "./chat-bus.js";
import { mountChatInterior, t } from "./rag-core.js";
import { createBird } from "./rag-bird.js";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// onClose: dünya hangi yolla kapanırsa kapansın (× düğmesi, Escape)
// çağrılır — FAB'ın kendi is-open
// durumunu tek bir yerden senkron tutması için.
export function buildAxiomPortal(onClose) {
  let hasEntered = false;
  let originEl = null;
  let entranceTimer = null;
  let focusTimer = null;
  let closeTimer = null;

  // ── World ─────────────────────────────────────────────────────────────
  const world = document.createElement("div");
  world.className = "rag-world";
  world.setAttribute("role", "dialog");
  world.setAttribute("aria-modal", "true");
  world.hidden = true;

  world.innerHTML = `
    <div class="rag-world__sky" aria-hidden="true">
      <div class="rag-world__halo"></div>
      <div class="rag-world__sun"></div>
      <svg class="rag-world__landscape" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path class="rag-world__ridge rag-world__ridge--far" d="M0 560 C170 515 245 547 360 465 C461 402 531 446 634 390 C736 335 786 385 900 354 C1072 307 1160 428 1280 389 C1370 362 1416 345 1440 353 L1440 900 L0 900Z"/>
        <path class="rag-world__ridge rag-world__ridge--mid" d="M0 650 C132 584 244 600 380 543 C510 488 618 522 733 474 C886 409 962 488 1100 460 C1251 426 1335 474 1440 438 L1440 900 L0 900Z"/>
        <path class="rag-world__ridge rag-world__ridge--near" d="M0 720 C166 680 215 709 363 655 C500 606 576 645 680 612 C810 569 935 622 1032 581 C1212 510 1315 597 1440 552 L1440 900 L0 900Z"/>
        <path class="rag-world__shore" d="M0 713 C181 680 265 727 406 672 C550 616 633 662 755 621 C902 570 1044 623 1166 584 C1287 550 1364 584 1440 553"/>
        <path class="rag-world__shore rag-world__shore--fine" d="M0 747 C170 718 289 748 415 705 C566 660 642 702 773 654 C910 614 1068 650 1180 620 C1287 592 1370 609 1440 592"/>
      </svg>
      <div class="rag-world__haze"></div>
    </div>
    <div class="rag-world__folio" aria-hidden="true"><span>AXIOM</span></div>
    <button type="button" class="rag-world__close">
      <span aria-hidden="true">×</span>
    </button>
    <div class="rag-world__stage"></div>
    <div class="rag-world__chat">
      <div class="rag-world__chat-glass"></div>
    </div>`;
  document.body.appendChild(world);

  const stage = world.querySelector(".rag-world__stage");
  const chatRoot = world.querySelector(".rag-world__chat");
  const chat = mountChatInterior(chatRoot.querySelector(".rag-world__chat-glass"));
  chatRoot.querySelector(".rag-world__chat-glass").classList.add("rag-world__chat-interior");
  const closeBtn = world.querySelector(".rag-world__close");
  closeBtn.setAttribute("aria-label", t("worldClose"));

  const bird = createBird(stage, { reduced });

  // ── Karakter tepkileri — chat-bus üzerinden, rag-core'a hiç dokunmadan ──
  on(ChatEvent.LISTEN_START, () => bird.setMood("listening"));
  on(ChatEvent.LISTEN_END, () => bird.setMood("idle"));
  on(ChatEvent.REQUEST_SENT, () => bird.setMood("thinking"));
  on(ChatEvent.RESPONSE_RECEIVED, () => bird.setMood("pleased"));
  on(ChatEvent.ERROR, () => bird.setMood("uneasy"));

  // ── Portal geçişi — FAB'ın konumundan büyüyen bir mürekkep çemberi ──────
  function positionIris() {
    if (!originEl) return;
    const r = originEl.getBoundingClientRect();
    world.style.setProperty("--iris-x", `${r.left + r.width / 2}px`);
    world.style.setProperty("--iris-y", `${r.top + r.height / 2}px`);
  }
  window.addEventListener("resize", () => { if (!world.hidden) positionIris(); });

  function openWorldFrom(origin) {
    originEl = origin;
    openWorld();
  }

  function openWorld() {
    clearTimeout(closeTimer);
    clearTimeout(entranceTimer);
    clearTimeout(focusTimer);
    world.classList.remove("is-closing");
    const firstEntrance = !hasEntered;
    hasEntered = true;
    positionIris();
    world.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => world.classList.add("is-open")));
    bird.wake(firstEntrance);
    // Sahne düzeni: gökyüzü açılır → kuş süzülür → sohbet camı yükselir (sinematik giriş).
    const chatDelay = reduced ? 0 : firstEntrance ? 1000 : 420;
    entranceTimer = setTimeout(() => chatRoot.classList.add("is-risen"), chatDelay);
    focusTimer = setTimeout(() => chat.input.focus(), chatDelay + (reduced ? 40 : 260));
  }

  // Kapanış çemberi geri sarmaz (clip-path'i tersine çevirmek opacity ile
  // yarışır) — .is-open'ı KORUYUP üstüne .is-closing eklenir, böylece
  // clip-path 150%'de sabit kalır ve yalnızca opacity temiz biçimde söner.
  function closeWorld(notify = true) {
    if (world.hidden || world.classList.contains("is-closing")) return;
    clearTimeout(entranceTimer);
    clearTimeout(focusTimer);
    world.classList.add("is-closing");
    chatRoot.classList.remove("is-risen");
    bird.sleep();
    closeTimer = setTimeout(() => {
      world.hidden = true;
      world.classList.remove("is-open", "is-closing");
      originEl?.focus();
    }, reduced ? 0 : 280);
    if (notify) onClose && onClose();
  }

  closeBtn.addEventListener("click", () => closeWorld());

  document.addEventListener("keydown", (e) => {
    const activeDialog = !world.hidden ? world : null;
    if (!activeDialog) return;
    if (e.key === "Escape") {
      closeWorld();
    }
    if (e.key !== "Tab") return;
    const focusable = [...activeDialog.querySelectorAll("button:not(:disabled), input:not(:disabled)")];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (!first) return;
    if (e.shiftKey && (document.activeElement === first || !activeDialog.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !activeDialog.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  });

  // Dil değişince kapanış etiketini yenile (rag-core sohbeti kendi güncelliyor).
  document.addEventListener("click", (e) => {
    if (e.target.id === "lang-toggle") {
      setTimeout(() => {
        closeBtn.setAttribute("aria-label", t("worldClose"));
      }, 50);
    }
  });

  return {
    chat,
    closeBtn,
    openWorldFrom,
    closeWorld: () => closeWorld(false),
    closePortal: () => closeWorld(false),
  };
}
