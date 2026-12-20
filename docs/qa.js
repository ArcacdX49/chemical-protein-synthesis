import { fetchSiteAttachment, fromClipboardImage, MAX_ATTACHMENT_SIZE, SITE_IMAGE_TYPE, siteImageUrl } from "./qa-images.js";

const drawer = document.querySelector("#qa-drawer");
const backdrop = document.querySelector("#qa-backdrop");
const opener = document.querySelector("#qa-open");
const input = document.querySelector("#qa-question");
const messages = document.querySelector("#qa-messages");
const submit = document.querySelector("#qa-submit");
const form = document.querySelector("#qa-form");
const newChat = document.querySelector("#qa-new");
const currentPane = document.querySelector("#qa-current");
const historyPane = document.querySelector("#qa-history");
const selection = document.querySelector("#qa-selection");
const fileInput = document.querySelector("#qa-file");
const addFile = document.querySelector("#qa-add-file");
const removeFile = document.querySelector("#qa-remove-file");
const attachmentRow = document.querySelector("#qa-attachment");
const thumbnail = document.querySelector("#qa-file-preview");
const fileName = document.querySelector("#qa-file-name");
const fileError = document.querySelector("#qa-file-error");
const historyList = document.querySelector("#qa-history-list");
const narrow = matchMedia("(max-width: 700px)");
const welcome = messages.firstElementChild.cloneNode(true);
const conversationKey = "qiuzuo-current-conversation";

function storedConversation() {
  try {
    const id = sessionStorage.getItem(conversationKey);
    if (/^[a-f0-9-]{36}$/.test(id ?? "")) return id;
  } catch {}
  return null;
}

let conversationId = storedConversation();
let restored = false;
let restoring = false;
let sending = false;
let importing = false;
let deleting = false;
let historyRequest = 0;
let conversationRequest = 0;
let attachmentRequest = 0;
let drawerOpen = false;
let closeTimer;
let lastFocus;
let attachment;
let thumbnailUrl;

function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function saveConversation(id) {
  conversationId = id;
  try { sessionStorage.setItem(conversationKey, id); } catch {}
}

function setBusyControls() {
  submit.disabled = sending || restoring || importing || deleting;
  newChat.disabled = sending || deleting;
  addFile.disabled = removeFile.disabled = input.disabled = sending;
  submit.dataset.busy = String(sending);
}

function updateModality() {
  drawer.setAttribute("aria-modal", String(drawerOpen && narrow.matches));
}

function setOpen(open, focus = true) {
  if (drawerOpen === open) return;
  clearTimeout(closeTimer);
  const restoreFocus = drawer.contains(document.activeElement);
  drawerOpen = open;
  updateModality();
  document.body.classList.toggle("qa-open", open);
  opener.setAttribute("aria-expanded", String(open));
  drawer.inert = !open;
  if (open) {
    lastFocus = document.activeElement;
    drawer.hidden = backdrop.hidden = false;
    drawer.getBoundingClientRect();
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    if (conversationId && !restored && !restoring) restoreConversation(conversationId);
    if (focus) (currentPane.hidden ? selection.querySelector("[aria-checked=true]") : input)?.focus({ preventScroll: true });
  } else {
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    closeTimer = setTimeout(() => {
      if (!drawerOpen) drawer.hidden = backdrop.hidden = true;
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 360);
    if (restoreFocus) lastFocus?.focus({ preventScroll: true });
  }
}

function switchTab(history) {
  currentPane.hidden = history;
  historyPane.hidden = !history;
  selection.dataset.selection = history ? "history" : "current";
  if (history) loadHistory();
}

opener.addEventListener("click", () => setOpen(true));
document.querySelector("#qa-close").addEventListener("click", () => setOpen(false));
backdrop.addEventListener("click", () => setOpen(false));
narrow.addEventListener("change", updateModality);
selection.addEventListener("site:segment-select", event => switchTab(event.detail === "history"));
document.addEventListener("keydown", event => {
  if (!drawerOpen || document.querySelector("dialog[open]")) return;
  if (event.key === "Escape") { setOpen(false); return; }
  if (event.key !== "Tab" || !narrow.matches) return;
  const focusable = [...drawer.querySelectorAll("button:not([disabled]), textarea, a[href], input")]
    .filter(node => node.tabIndex >= 0 && node.getClientRects().length);
  const first = focusable[0], last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
});

function moveTo(item) {
  if (!item.target) return;
  const target = document.querySelector(item.target);
  if (!target) return;
  if (item.evidence?.[0]?.step) window.selectMechanismStep?.(item.evidence[0].step);
  const destination = item.evidence?.[0]?.step ? "#mechanism-steps" : item.target;
  window.navigateToSection(destination);
  target.classList.add("qa-highlight");
  setTimeout(() => target.classList.remove("qa-highlight"), 2200);
}

function questionBubble(question, name) {
  const bubble = el("p", "qa-question-bubble", question || "请解读这份附件并查找相关的站内内容。");
  if (name) bubble.append(el("small", "qa-bubble-file", name));
  messages.append(bubble);
}

function literatureCard(evidence) {
  const { source, kind, asset, hint, quote, shortened } = evidence;
  const card = el("figure", "qa-literature-card");
  const label = kind === "figure" ? hint || (asset ? "论文原图" : "原图出处") : quote ? "原文节选" : "原文位置";
  const caption = el("figcaption", "qa-literature-caption");
  caption.append(el("strong", "qa-literature-label", label));
  if (kind === "figure" && asset) {
    const button = el("button", "qa-literature-image");
    button.type = "button";
    button.dataset.image = asset;
    button.dataset.caption = label;
    button.dataset.cite = [source.title, source.location, "DOI " + source.doi, "许可 " + source.license].join(" · ");
    button.setAttribute("aria-label", "放大" + label);
    const image = el("img");
    image.src = asset;
    image.alt = hint || source.location + " · " + source.title;
    image.loading = "lazy";
    image.decoding = "async";
    button.append(image, el("span", "qa-literature-zoom", "放大原图"));
    card.append(button);
  }
  if (quote) {
    const excerpt = el("blockquote", "qa-literature-quote", quote);
    excerpt.lang = "en";
    excerpt.cite = source.url;
    if (shortened) excerpt.append(el("span", "qa-literature-ellipsis", " …"));
    card.append(excerpt);
  }
  const title = el("span", "qa-literature-title", source.title);
  title.lang = "en";
  caption.append(title, el("span", "qa-literature-location", source.location));
  const links = el("div", "qa-literature-links");
  const original = el("a", "", kind === "figure" ? "查看论文原图" : "查看原文");
  original.href = source.url;
  original.target = "_blank";
  original.rel = "noopener noreferrer";
  const doi = el("a", "", "DOI " + source.doi);
  doi.href = "https://doi.org/" + source.doi;
  doi.target = "_blank";
  doi.rel = "noopener noreferrer";
  links.append(original, doi);
  if (source.license) {
    const license = el("a", "", source.license.replace(/^https:\/\/creativecommons\.org\/licenses\//, "CC ").replace(/\/$/, "").replace("/", " ").toUpperCase());
    license.href = source.license;
    license.target = "_blank";
    license.rel = "noopener noreferrer";
    links.append(license);
  }
  caption.append(links);
  card.append(caption);
  return card;
}

function answerCard(item, parent) {
  const card = el("article", "qa-answer");
  card.append(el("p", "qa-answer-text", item.answer));
  parent.append(card);
  if (item.literatureEvidence?.length) {
    const literature = el("section", "qa-literature");
    literature.append(el("h3", "qa-literature-heading", "论文证据"), ...item.literatureEvidence.map(literatureCard));
    card.append(literature);
  }
  if (!item.evidence?.length) return;
  const refs = el("div", "qa-refs");
  refs.append(el("p", "qa-source-note", "相关站内材料"));
  card.append(refs);
  window.mountSiteGlassActions(refs, "qa-source-actions", item.evidence.map(ref => ({
    label: `${ref.title} · ${ref.source}`, icon: "bookmark", onSelect: () => moveTo({ target: ref.target, evidence: [ref] }),
  })));
}

function showFileError(message = "") {
  fileError.textContent = message;
  fileError.hidden = !message;
}

function setAttachment(file) {
  ++attachmentRequest;
  importing = false;
  setBusyControls();
  attachment = file;
  if (thumbnailUrl) URL.revokeObjectURL(thumbnailUrl);
  thumbnailUrl = file?.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
  if (thumbnailUrl) thumbnail.src = thumbnailUrl;
  else thumbnail.removeAttribute("src");
  thumbnail.hidden = !thumbnailUrl;
  addFile.setAttribute("data-attached", String(Boolean(file)));
  attachmentRow.hidden = !file;
  fileName.textContent = file?.name ?? "";
  fileName.title = file?.name ?? "";
  showFileError();
}

function selectAttachment(file) {
  if (sending || !file) return;
  ++attachmentRequest;
  importing = false;
  setBusyControls();
  if (!/\.(png|jpe?g|webp|gif|pdf|txt)$/i.test(file.name)) return showFileError("请选择图片、PDF 或 TXT。");
  if (!file.size || file.size > MAX_ATTACHMENT_SIZE) return showFileError("附件须有内容，且大小最多为 8 MB。");
  setAttachment(file);
}

async function importAttachment(read) {
  if (sending) return;
  const request = ++attachmentRequest;
  showFileError();
  importing = true;
  setBusyControls();
  try {
    const file = await read();
    if (request === attachmentRequest) selectAttachment(file);
  } catch {
    if (request === attachmentRequest) showFileError("无法读取这张图片，请重新复制或上传。");
  } finally {
    if (request === attachmentRequest) {
      importing = false;
      setBusyControls();
    }
  }
}

addFile.addEventListener("click", () => fileInput.click());
removeFile.addEventListener("click", () => { setAttachment(undefined); addFile.focus(); });
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  fileInput.value = "";
  selectAttachment(file);
});
input.addEventListener("input", () => showFileError());

document.addEventListener("dragstart", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest("main") || !event.dataTransfer) return;
  const url = siteImageUrl(image.currentSrc || image.src);
  if (!url || sending) return;
  event.dataTransfer.effectAllowed = "copy";
  event.dataTransfer.setData(SITE_IMAGE_TYPE, url.href);
  event.dataTransfer.setData("text/uri-list", url.href);
  setOpen(true, false);
  switchTab(false);
});
document.addEventListener("dragend", () => drawer.removeAttribute("data-image-drag"));
drawer.addEventListener("dragover", event => {
  if (!Array.from(event.dataTransfer?.types ?? []).some(type => [SITE_IMAGE_TYPE, "Files", "text/uri-list"].includes(type))) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = sending ? "none" : "copy";
  drawer.toggleAttribute("data-image-drag", !sending);
});
drawer.addEventListener("dragleave", event => {
  if (!drawer.contains(event.relatedTarget)) drawer.removeAttribute("data-image-drag");
});
drawer.addEventListener("drop", event => {
  const data = event.dataTransfer;
  if (!data) return;
  const websiteImage = siteImageUrl(data.getData(SITE_IMAGE_TYPE) || data.getData("text/uri-list").split(/\r?\n/).find(line => line && !line.startsWith("#")));
  if (!websiteImage && !data.files.length) return;
  event.preventDefault();
  drawer.removeAttribute("data-image-drag");
  if (sending) return;
  switchTab(false);
  if (websiteImage) importAttachment(() => fetchSiteAttachment(websiteImage));
  else if (data.files.length === 1) selectAttachment(data.files[0]);
  else showFileError("一次可附加一个文件。");
});
drawer.addEventListener("paste", event => {
  const image = [...(event.clipboardData?.items ?? [])].find(item => item.kind === "file" && item.type.startsWith("image/"))?.getAsFile()
    ?? [...(event.clipboardData?.files ?? [])].find(file => file.type.startsWith("image/"));
  if (!image || sending) return;
  event.preventDefault();
  switchTab(false);
  importAttachment(() => fromClipboardImage(image));
});

function resetConversation(showCurrent = true) {
  if (sending || deleting) return;
  ++conversationRequest;
  saveConversation(crypto.randomUUID());
  restoring = false;
  restored = true;
  setBusyControls();
  input.value = "";
  setAttachment(undefined);
  messages.replaceChildren(welcome.cloneNode(true));
  if (showCurrent) { switchTab(false); input.focus({ preventScroll: true }); }
}
newChat.addEventListener("click", () => resetConversation());

async function restoreConversation(id, focus = false) {
  if (sending || deleting) return;
  const request = ++conversationRequest;
  saveConversation(id);
  restoring = true;
  restored = false;
  setBusyControls();
  if (focus) {
    input.value = "";
    setAttachment(undefined);
    switchTab(false);
  }
  messages.replaceChildren(el("p", "qa-pending", "正在读取对话…"));
  try {
    const response = await fetch(`/api/qa?conversation=${encodeURIComponent(id)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "暂时无法读取对话。");
    if (request !== conversationRequest) return;
    messages.replaceChildren(...(data.items.length ? [] : [welcome.cloneNode(true)]));
    [...data.items].reverse().forEach(item => {
      questionBubble(item.question, item.attachmentName);
      answerCard(item, messages);
    });
    restored = true;
    messages.scrollTop = messages.scrollHeight;
  } catch (error) {
    if (request === conversationRequest) messages.replaceChildren(el("p", "qa-error", error.message));
  } finally {
    if (request === conversationRequest) {
      restoring = false;
      setBusyControls();
      if (focus && drawerOpen) input.focus({ preventScroll: true });
    }
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (sending || restoring || importing || deleting) return;
  const question = input.value.trim();
  if (!question && !attachment) { showFileError("请输入问题或选择附件。"); input.focus(); return; }
  if (!conversationId) saveConversation(crypto.randomUUID());
  restored = true;
  showFileError();
  let options = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, conversationId }) };
  if (attachment) {
    const data = new FormData();
    data.set("question", question);
    data.set("conversationId", conversationId);
    data.set("attachment", attachment);
    options = { method: "POST", body: data };
  }
  questionBubble(question, attachment?.name);
  sending = true;
  setBusyControls();
  const pending = el("p", "qa-pending", attachment ? "正在读取附件、查找站内资料并生成回答…" : "正在阅读站内资料并生成回答…");
  messages.append(pending);
  messages.scrollTop = messages.scrollHeight;
  try {
    const response = await fetch("/api/qa", options);
    const item = await response.json();
    if (!response.ok) throw new Error(item.error || "请求失败");
    input.value = "";
    setAttachment(undefined);
    pending.remove();
    answerCard(item, messages);
    if (item.matched) moveTo(item);
    if (!historyPane.hidden) loadHistory();
  } catch (error) {
    pending.textContent = error.message || "问答服务暂时不可用。";
    pending.className = "qa-error";
  } finally {
    sending = false;
    setBusyControls();
    messages.scrollTop = messages.scrollHeight;
    if (drawerOpen && !currentPane.hidden) input.focus({ preventScroll: true });
  }
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
    event.preventDefault();
    form.requestSubmit();
  }
});

async function loadHistory() {
  const request = ++historyRequest;
  historyList.replaceChildren(el("p", "qa-pending", "正在读取记录…"));
  try {
    const response = await fetch("/api/qa");
    const data = await response.json();
    if (request !== historyRequest) return;
    if (!response.ok) throw new Error(data.error || "读取失败");
    historyList.replaceChildren();
    if (!data.items.length) { historyList.append(el("p", "qa-empty", "还没有保存的问答。")); return; }
    const latest = new Map();
    data.items.forEach(item => {
      const id = item.conversationId ?? item.id;
      if (!latest.has(id)) latest.set(id, item);
    });
    latest.forEach((item, id) => {
      const block = el("article", "qa-history-item");
      const top = el("div", "qa-history-item-top");
      top.append(el("h3", "", item.question));
      block.append(top);
      historyList.append(block);
      window.mountSiteGlassActions(top, "qa-history-actions", [
        { label: "继续对话", onSelect: () => restoreConversation(id, true) },
        { label: "删除对话", destructive: true, onSelect: () => deleteHistory(id) },
      ]);
      answerCard(item, block);
    });
  } catch (error) {
    if (request === historyRequest) historyList.replaceChildren(el("p", "qa-error", error.message || "读取失败"));
  }
}

async function deleteHistory(id) {
  if (sending || deleting) return;
  const url = id ? `/api/qa?conversation=${encodeURIComponent(id)}` : "/api/qa";
  deleting = true;
  setBusyControls();
  let succeeded = false;
  try {
    const response = await fetch(url, { method: "DELETE" });
    if (!response.ok) throw new Error("暂时无法删除对话，请重试。");
    succeeded = true;
  } catch {
    historyList.append(el("p", "qa-error", "暂时无法删除对话，请重试。"));
  } finally {
    deleting = false;
    setBusyControls();
  }
  if (succeeded) {
    if (!id || id === conversationId) resetConversation(false);
    loadHistory();
  }
}

document.querySelector("#qa-clear").addEventListener("click", () => {
  if (!sending && !deleting) document.dispatchEvent(new Event("site:confirm-clear-history"));
});
document.addEventListener("site:clear-history", () => deleteHistory());
drawer.inert = true;
drawer.dataset.qaReady = "";
