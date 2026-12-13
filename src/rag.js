// rag.js — AXIOM corner FAB. Owns only the toggle button and its open/closed
// bookkeeping; the chat surface lives in rag-world.js and opens directly.

import { emit, ChatEvent } from "./chat-bus.js";
import { AXIOM_ICON, t, updateLabels, showWelcomeIfEmpty, wireChatForm } from "./rag-core.js";
import { buildAxiomPortal } from "./rag-world.js";

function buildToggle() {
  const toggle = document.createElement("button");
  toggle.id = "rag-toggle";
  toggle.setAttribute("aria-label", "Can'ın Defteri'ni aç");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = `<span class="rag-fab__orb"><span class="rag-fab__icon">${AXIOM_ICON}</span></span><span class="rag-fab__label">${t("fabLabel")}</span><kbd class="rag-fab__kbd">⌘K</kbd>`;
  document.body.appendChild(toggle);
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    requestAnimationFrame(() => {
      const lbl = toggle.querySelector(".rag-fab__label");
      if (lbl) lbl.textContent = t("fabLabel");
    });
  });
  return toggle;
}

function initRAG() {
  const toggle = buildToggle();
  let isOpen = false;

  function setClosed() {
    isOpen = false;
    toggle.setAttribute("aria-expanded", "false");
    toggle.classList.remove("is-open");
    emit(ChatEvent.CLOSED);
  }

  const portal = buildAxiomPortal(setClosed);
  const chat = portal.chat;

  function open() {
    isOpen = true;
    toggle.setAttribute("aria-expanded", "true");
    toggle.classList.add("is-open");
    updateLabels(chat);
    showWelcomeIfEmpty(chat);
    emit(ChatEvent.OPENED);
    portal.openWorldFrom(toggle);
  }

  function close() {
    portal.closePortal();
    setClosed();
  }

  toggle.addEventListener("click", () => (isOpen ? close() : open()));
  chat.closeBtn.addEventListener("click", close);

  wireChatForm(chat);

  // Hide the FAB while the intro-gate is in view — the gate has its own
  // always-visible island chat surface (rag-gate.js), no need for both at once.
  const gate = document.getElementById("intro-gate");
  if (gate) {
    const observer = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle("intro-gate-active", entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(gate);
  }
}

document.addEventListener("DOMContentLoaded", initRAG);
