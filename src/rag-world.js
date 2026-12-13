// AXIOM Spotlight Workspace — centered frosted-glass AI modal with reactive neural core.
import { on, ChatEvent } from "./chat-bus.js";
import { mountChatInterior, t } from "./rag-core.js";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function buildAxiomPortal(onClose) {
  let originEl = null;
  let closeTimer = null;

  const backdrop = document.createElement("div");
  backdrop.className = "rag-spotlight";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Can'ın Defteri");
  backdrop.setAttribute("data-lenis-prevent", "");
  backdrop.hidden = true;

  const card = document.createElement("div");
  card.className = "rag-spotlight__card";
  card.innerHTML = `<div class="rag-spotlight__aura" aria-hidden="true"></div><div class="rag-spotlight__inner"></div>`;
  backdrop.appendChild(card);
  document.body.appendChild(backdrop);

  const inner = card.querySelector(".rag-spotlight__inner");
  const chat = mountChatInterior(inner);
  chat.messages.setAttribute("data-lenis-prevent", "");
  chat.messages.setAttribute("data-lenis-prevent-wheel", "");
  chat.messages.setAttribute("data-lenis-prevent-touch", "");

  // Reactive orb states on card
  on(ChatEvent.LISTEN_START, () => card.setAttribute("data-state", "listening"));
  on(ChatEvent.LISTEN_END, () => card.removeAttribute("data-state"));
  on(ChatEvent.REQUEST_SENT, () => card.setAttribute("data-state", "thinking"));
  on(ChatEvent.RESPONSE_RECEIVED, () => card.setAttribute("data-state", "ready"));
  on(ChatEvent.ERROR, () => card.setAttribute("data-state", "error"));

  function openWorldFrom(origin) {
    originEl = origin;
    clearTimeout(closeTimer);
    backdrop.classList.remove("is-closing");
    backdrop.hidden = false;
    document.documentElement.classList.add("rag-modal-open");
    requestAnimationFrame(() => requestAnimationFrame(() => backdrop.classList.add("is-open")));
    setTimeout(() => chat.input.focus(), reduced ? 0 : 180);
  }

  function closePortal(notify = true) {
    if (backdrop.hidden) return;
    backdrop.classList.remove("is-open");
    backdrop.classList.add("is-closing");
    document.documentElement.classList.remove("rag-modal-open");
    closeTimer = setTimeout(() => {
      backdrop.hidden = true;
      backdrop.classList.remove("is-closing");
      originEl?.focus();
    }, reduced ? 0 : 200);
    if (notify) onClose && onClose();
  }

  // Click outside card closes spotlight
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closePortal();
  });

  // Escape closes; Cmd/Ctrl+K toggles
  document.addEventListener("keydown", (e) => {
    if (!backdrop.hidden && e.key === "Escape") {
      e.preventDefault();
      closePortal();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.hidden) {
        document.getElementById("rag-toggle")?.click();
      } else {
        closePortal();
      }
    }
  });

  return { chat, openWorldFrom, closePortal };
}
