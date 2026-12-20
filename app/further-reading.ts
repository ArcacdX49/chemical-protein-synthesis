import { furtherReading, readingTopics } from "../lib/further-reading";

function escapeHtml(value: string | number) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

export const furtherReadingHtml = `
<section id="further-reading" class="content-section literature-section" data-nav="further-reading">
  <div class="section-heading">
    <div><p class="eyebrow">07 / FURTHER READING</p><h2>拓展阅读</h2></div>
    <p class="section-intro">各篇文献都附有阅读要点和 DOI，可用于查找反应性数据、肽段制备方法或蛋白质合成案例。</p>
  </div>
  <div class="literature-tools">
    <div class="literature-filters" role="group" aria-label="按研究主题筛选">
      <button type="button" data-literature-filter="all" aria-pressed="true">全部</button>
      ${Object.entries(readingTopics).map(([id, label]) =>
        `<button type="button" data-literature-filter="${id}" aria-pressed="false">${label}</button>`).join("")}
    </div>
    <div class="literature-search"><label for="literature-query">检索拓展文献</label>
      <input id="literature-query" type="search" autocomplete="off" placeholder="输入作者、题名、关键词或 DOI">
    </div>
  </div>
  <p class="literature-count" role="status">共 ${furtherReading.length} 篇</p>
  <ol class="literature-list">
    ${furtherReading.map(paper => `
    <li id="reading-${paper.id}" class="literature-entry" data-topic="${paper.topic}" data-search-terms="${escapeHtml(paper.keywords.join(" "))}">
      <span class="literature-tag">${readingTopics[paper.topic]}</span>
      <h3 lang="en">${escapeHtml(paper.title)}</h3>
      <p class="literature-citation" lang="en">${escapeHtml(paper.authors)} <i>${escapeHtml(paper.journal)}</i> <b>${paper.year}</b>, <i>${escapeHtml(paper.volume)}</i>, ${escapeHtml(paper.locator)}.</p>
      <p>${escapeHtml(paper.note)}</p>
      <a class="literature-link" href="https://doi.org/${escapeHtml(paper.doi)}" target="_blank" rel="noopener noreferrer">
        <span>DOI <span lang="en">${escapeHtml(paper.doi)}</span></span>
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="./icons.svg#link"></use></svg>
      </a>
    </li>`).join("")}
  </ol>
  <p class="literature-empty" hidden>当前筛选条件下没有文献。可更换关键词或选择「全部」。</p>
</section>`;
