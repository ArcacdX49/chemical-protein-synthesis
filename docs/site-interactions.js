import { createMorph } from "./vendor/morphicons.mjs";

const closeIcon = "M6 6l12 12M18 6 6 18";
const checkIcon = "m5 12 4 4L19 6";
const circleMinus = "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 12h8";
const expandIcon = "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5";
const contractIcon = "M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5";

function bindMorph(control, inactive, active, attribute) {
  const fallback = control.querySelector("svg.icon");
  const idleIcon = inactive ?? Array.from(fallback?.querySelectorAll("path") ?? [], path => path.getAttribute("d")).join(" ");
  if (!idleIcon) return;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "icon site-morph-icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  svg.appendChild(path);

  const state = attribute === "disabled"
    ? () => control.hasAttribute(attribute)
    : () => control.getAttribute(attribute) === "true";
  let isActive = state();
  const morph = createMorph(path, isActive ? active : idleIcon, { reducedMotion: "user", strokeWidth: 1.7 });
  if (fallback) fallback.replaceWith(svg);
  else (control.querySelector(".image-zoom-hint") ?? control).appendChild(svg);

  const observer = new MutationObserver(() => {
    const next = state();
    if (next === isActive) return;
    isActive = next;
    morph.morphTo(next ? active : idleIcon, "bouncy");
  });
  observer.observe(control, { attributes: true, attributeFilter: [attribute] });
}

function wireReadingLibrary() {
  const library = document.querySelector("#further-reading");
  const search = library?.querySelector("#literature-query");
  const count = library?.querySelector(".literature-count");
  const empty = library?.querySelector(".literature-empty");
  if (!library || !search || !count || !empty) return;

  const filters = [...library.querySelectorAll("[data-literature-filter]")];
  const entries = [...library.querySelectorAll(".literature-entry")];
  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase().replace(/[‐‑–—]/g, "-");
  const searchableText = entries.map(entry => normalize(`${entry.textContent} ${entry.dataset.searchTerms || ""}`));
  let selected = "all";

  function update() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach((entry, index) => {
      const isInTopic = selected === "all" || entry.dataset.topic === selected;
      entry.hidden = !(isInTopic && terms.every(term => searchableText[index].includes(term)));
      if (!entry.hidden) visible += 1;
    });
    filters.forEach(filter => filter.setAttribute("aria-pressed", String(filter.dataset.literatureFilter === selected)));
    count.textContent = `显示 ${visible} / ${entries.length} 篇`;
    empty.hidden = visible !== 0;
  }

  search.addEventListener("input", update);
  filters.forEach(filter => filter.addEventListener("click", () => {
    selected = filter.dataset.literatureFilter;
    update();
  }));
  library.addEventListener("site:reveal-reading", () => {
    selected = "all";
    search.value = "";
    update();
  });
  update();
}

function wireMobileNavigation() {
  const toggle = document.querySelector("#nav-open");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;

  const header = toggle.closest(".site-header");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = open => toggle.setAttribute("aria-expanded", String(open));
  toggle.addEventListener("click", () => setOpen(!isOpen()));
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("pointerdown", event => {
    if (isOpen() && !toggle.contains(event.target) && !nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });
  matchMedia("(max-width: 700px)").addEventListener("change", () => setOpen(false));
  header.setAttribute("data-mobile-navigation", "");
}

function wireGlossary() {
  let active = null;
  let closeTimer;
  function dismiss() {
    clearTimeout(closeTimer);
    if (active) active.tip.hidden = true;
    active = null;
  }
  function positionTip() {
    if (!active) return;
    const { trigger, tip } = active;
    const anchor = trigger.getBoundingClientRect();
    if (anchor.bottom <= 0 || anchor.top >= innerHeight) {
      dismiss();
      return;
    }
    const { width, height } = tip.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const left = Math.min(Math.max(12, anchor.left + (anchor.width - width) / 2), viewportWidth - width - 12);
    const top = anchor.top > height + 24 ? anchor.top - height - 9 : Math.min(anchor.bottom + 9, innerHeight - height - 12);
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  document.querySelectorAll(".term-trigger").forEach(trigger => {
    const tip = document.getElementById(trigger.getAttribute("aria-describedby"));
    document.body.append(tip);
    function show() {
      dismiss();
      active = { trigger, tip };
      tip.hidden = false;
      positionTip();
    }
    function scheduleDismiss() {
      if (active?.trigger === trigger && !trigger.matches(":focus-visible")) {
        closeTimer = setTimeout(dismiss, 160);
      }
    }
    trigger.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") show();
    });
    trigger.addEventListener("pointerleave", scheduleDismiss);
    trigger.addEventListener("focus", () => {
      if (trigger.matches(":focus-visible")) show();
    });
    trigger.addEventListener("blur", () => {
      if (active?.trigger === trigger) dismiss();
    });
    trigger.addEventListener("click", event => {
      if (active?.trigger === trigger && event.pointerType !== "mouse") dismiss();
      else show();
    });
    tip.addEventListener("pointerenter", () => clearTimeout(closeTimer));
    tip.addEventListener("pointerleave", scheduleDismiss);
  });

  document.addEventListener("pointerdown", event => {
    if (active && !active.trigger.contains(event.target) && !active.tip.contains(event.target)) dismiss();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") dismiss();
  });
  addEventListener("scroll", positionTip, { passive: true });
  addEventListener("resize", positionTip);
}

function init() {
  function addMorph(selector, inactive, active, attribute = "aria-expanded") {
    document.querySelectorAll(selector).forEach(control => {
      bindMorph(control, inactive, active, attribute);
    });
  }
  addMorph("#search-open", "M17.5 10.75a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 1 1 13.5 0M16 16l4.5 4.5", closeIcon);
  addMorph("#nav-open", null, closeIcon);
  addMorph("#qa-open", "m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z", closeIcon);
  addMorph("#qa-add-file", "m20 11-8.7 8.7a5 5 0 0 1-7.1-7.1l9.3-9.3a3.5 3.5 0 0 1 5 5l-9.3 9.3a2 2 0 0 1-2.8-2.8l8.6-8.6", checkIcon, "data-attached");
  addMorph(".case-question summary", circleMinus + "M12 8v8", circleMinus);
  addMorph("[data-image]:has(.image-zoom-hint), .evidence-conclusion [data-image]", expandIcon, contractIcon);
  const summary = document.querySelector(".case-question summary");
  const details = summary?.closest("details");
  const updateDisclosure = () => summary?.setAttribute("aria-expanded", String(details?.open));
  if (details) {
    updateDisclosure();
    details.addEventListener("toggle", updateDisclosure);
  }
  wireReadingLibrary();
  wireMobileNavigation();
  wireGlossary();
}

init();
