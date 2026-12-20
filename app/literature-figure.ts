type FigureLink = { label: string; url: string };
export type FigureGuide = readonly { x: number; y: number; title: string; detail: string }[];
type FigureImage = { asset: string; width: number; height: number; alt: string; guide?: FigureGuide };

export type LiteratureFigure = FigureImage & {
  title: string;
  note?: string;
  citation: string;
  links: FigureLink[];
};

function escape(text: string) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

export function figureImageHtml({ asset, width, height, alt, guide }: FigureImage) {
  const img = `<img src="/assets/${escape(asset)}" width="${width}" height="${height}" alt="${escape(alt)}" loading="lazy" decoding="async">`;
  if (!guide?.length) return img;
  const pins = guide.map(({ x, y }, index) =>
    `<span class="figure-pin" style="--pin-x:${x}%;--pin-y:${y}%">${index + 1}</span>`
  ).join("");
  return `<span class="annotated-image" style="--guide-max-width:${Math.round(460 * width / height)}px">${img}<span class="figure-pins" aria-hidden="true">${pins}</span></span>`;
}

export function figureGuideHtml(guide?: FigureGuide) {
  if (!guide?.length) return "";
  return `<ol class="figure-guide" aria-label="中文读图指引">${guide.map(({ title, detail }, index) =>
    `<li><span class="figure-guide-key" aria-hidden="true">${index + 1}</span><div><b>${escape(title)}</b><p>${escape(detail)}</p></div></li>`
  ).join("")}</ol>`;
}

export function literatureFigureHtml(figure: LiteratureFigure) {
  const asset = `/assets/${escape(figure.asset)}`;
  const title = escape(figure.title);
  return `<figure class="paper-figure literature-figure">
    <button class="image-button" type="button" data-image="${asset}" data-caption="${title}" data-cite="${escape(figure.citation)}" aria-label="放大${title}">
      ${figureImageHtml(figure)}
      <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
    </button>
    <figcaption>
      <strong>${title}</strong>
      ${figure.note ? `<p>${escape(figure.note)}</p>` : ""}
      ${figureGuideHtml(figure.guide)}
      <small>${figure.links.map(link => `<a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${escape(link.label)}</a>`).join("")}</small>
    </figcaption>
  </figure>`;
}
