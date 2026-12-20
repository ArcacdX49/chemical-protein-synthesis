import data from "./literature-data.json";

type Fragment = { section: string; anchor: string; text: string; quote: boolean; page?: number; keywords?: string };
type PaperFigure = { label: string; anchor: string; caption: string; asset?: string | null; hint?: string; page?: string | null; sourceUrl?: string };
type Paper = { doi: string; title: string; year: string; url: string; license: string; aliases?: string[]; fragments: Fragment[]; figures: PaperFigure[] };
type Source = Omit<Paper, "fragments" | "figures" | "aliases"> & { location: string };
type TextMatch = { id: string; kind: "passage"; source: Source; text: string; quote: boolean };
type FigureMatch = { id: string; kind: "figure"; source: Source; text: string; asset?: string | null; hint?: string };
export type LiteratureMatch = TextMatch | FigureMatch;
export type LiteratureEvidence = { kind: "passage" | "figure"; source: Source; quote?: string; shortened?: boolean; asset?: string; hint?: string };

const vocabulary: [RegExp, string][] = [
  [/组蛋白|histone/i, "histone"], [/H1[.．]?2/i, "histone h1.2"], [/染色质|核小体|结合实验|emsa/i, "nucleosome chromatosome binding gel shift"], [/瓜氨酸化|瓜氨酸|citrullin/i, "citrullination citrullinated citrulline"], [/磷酸化/i, "phosphorylation phosphorylated"],
  [/促红细胞生成素|红细胞生成素|\bepo\b/i, "erythropoietin epo"], [/糖[型链]|糖基化|糖基/i, "glycosylation glycan glycoform"], [/折叠/i, "folding folded"], [/小鼠|红细胞压积/i, "mice mouse hematocrit activity"], [/质谱/i, "mass spectra mass spectrometry esi"], [/色谱|液相/i, "hplc chromatogram chromatography"], [/圆二色谱/i, "circular dichroism secondary structure cd"],
  [/固相|肽段制备|肽链制备|spps/i, "spps solid phase peptide synthesis"], [/哌啶|脱保护|去保护|去除保护/i, "piperidine deprotection removal"], [/循环|重复步骤/i, "iterative cycle deprotection coupling"], [/保护基|保护策略/i, "protecting group protection"], [/主链|骨架保护/i, "backbone protecting groups"], [/树脂|载体/i, "resin solid support linker"], [/肽链延长|接氨基酸|偶联|缩合/i, "coupling activation amide"], [/聚集|难合成|假脯氨酸/i, "aggregation difficult pseudoproline"],
  [/多肽|肽链|肽段/i, "peptide"], [/天然化学连接|天然肽键|ncl/i, "ncl native chemical ligation"], [/机理|机制/i, "mechanism mechanistic"], [/硫酯/i, "thioester thioesters"], [/巯基|硫醇/i, "thiol thiolate"], [/半胱氨酸/i, "cysteine cysteinyl"], [/丙氨酸/i, "alanine"], [/酰基迁移|酰基转移/i, "acyl transfer shift"], [/去硫|脱硫/i, "desulfurization desulfurized"], [/切割|裂解/i, "cleavage"], [/肽酰肼|酰肼/i, "hydrazide hydrazides"], [/酸性|酸度/i, "acidic ph"], [/泛素/i, "ubiquitin"], [/钌/i, "ruthenium ru catalyst"], [/辅助基/i, "auxiliary auxiliaries"], [/糖肽/i, "glycopeptide glycopeptides"],
  [/铁氰化|中性水相|2026年7月|2026 年 7 月/i, "ferricyanide pyrazole neutral 2026"], [/吡唑/i, "pyrazole"], [/硫酯中间体|不经硫酯|跳过硫酯/i, "thioester intermediate"], [/亚硝酸|酰基叠氮|酰叠氮/i, "nitrite azide acidic"], [/动力学|速率|离去基/i, "kinetics rate leaving exchange"], [/折射率|实时监测/i, "refractive index monitoring"], [/纯化|收率|纯度/i, "purification yield purity"], [/液相肽|液相合成/i, "lpps liquid phase synthesis"], [/化学酶法/i, "chemoenzymatic ceps"], [/自动流动|连续流|快流|自动化/i, "afps automated flow"], [/冷冻电镜|电镜/i, "cryo em density"], [/热稳定性/i, "thermal stability melting"], [/半合成|表达蛋白连接/i, "semisynthesis expressed protein ligation"],
];
const stop = new Set("a an the or and is with in of what are was as by for to at how this that on it their show paper figure figures me please were be from can wich exactly source quote original article".split(" "));

function words(input: string) {
  const lower = input.toLowerCase().normalize("NFKC");
  return new Set((lower.match(/[a-z][a-z0-9]*(?:\.[0-9]+)?/g) ?? []).filter(word => !stop.has(word)));
}

function terms(input: string) {
  return words(input + " " + vocabulary.filter(([pattern]) => pattern.test(input)).map(([, expansion]) => expansion).join(" "));
}

const papers: Paper[] = data.papers;
const index = papers.map(paper => ({
  paper,
  title: words(paper.title),
  fragments: paper.fragments.map(fragment => ({ fragment, terms: words(fragment.section + " " + fragment.text + " " + (fragment.keywords ?? "")) })),
  figures: paper.figures.map(figure => ({ figure, terms: words(figure.caption + " " + (figure.hint ?? "")) })),
}));
const frequency = new Map<string, number>();
for (const item of index) {
  const seen = new Set([...item.title, ...item.fragments.flatMap(({ terms }) => [...terms])]);
  for (const term of seen) frequency.set(term, (frequency.get(term) ?? 0) + 1);
}
function points(query: Set<string>, text: Set<string>) {
  let score = 0;
  for (const word of query) if (text.has(word)) score += 1 + Math.log((papers.length + 1) / ((frequency.get(word) ?? 0) + 1));
  return score;
}

function sourceFor(paper: Paper, anchor: string, location: string): Source {
  return { doi: paper.doi, title: paper.title, year: paper.year, url: anchor ? paper.url + "#" + anchor : paper.url, license: paper.license, location };
}

export function retrieveLiterature(question: string, priorTopics: string[] = []): LiteratureMatch[] {
  const normalizedQuestion = question.toLowerCase().normalize("NFKC");
  const mentionedYears = new Set(normalizedQuestion.match(/\b(?:19|20)\d{2}\b/g) ?? []);
  const current = terms(question);
  const prior = terms(priorTopics.slice(0, 2).join(" "));
  const contextWeight = current.size <= 2 || /^(?:那|所以|这[张个种些]|其中|它|刚才|具体|为什么|原[文图]|给[我出]|show|what about)/i.test(question) ? 0.65 : 0.15;
  const passages: { score: number; match: TextMatch }[] = [];
  const figures: { score: number; match: FigureMatch }[] = [];
  for (const { paper, title, fragments, figures: illustrations } of index) {
    const exactDoi = normalizedQuestion.includes(paper.doi);
    const named = paper.aliases?.some(alias => normalizedQuestion.includes(alias));
    const articleRelevance = points(current, title) * 0.45 + points(prior, title) * contextWeight * 0.25
      + (exactDoi ? 100 : 0) + (named ? 12 : 0) + (mentionedYears.has(paper.year) ? 5 : 0);
    for (const [position, { fragment, terms: vocabulary }] of fragments.entries()) {
      const direct = points(current, vocabulary);
      const indirect = points(prior, vocabulary);
      if (!exactDoi && direct < 2 && !(contextWeight > 0.5 && indirect > 3)) continue;
      const loc = fragment.page ? "PDF 第 " + fragment.page + " 页" + (fragment.section ? " · " + fragment.section : "") : fragment.section || "Article";
      const source = sourceFor(paper, fragment.anchor, loc);
      const score = direct + indirect * contextWeight + articleRelevance;
      passages.push({ score, match: { id: paper.doi + ":p" + position, kind: "passage", source, text: fragment.text, quote: fragment.quote } });
    }
    for (const [position, { figure, terms: vocabulary }] of illustrations.entries()) {
      const direct = points(current, vocabulary);
      const indirect = points(prior, vocabulary);
      if (!exactDoi && direct < 2 && !(contextWeight > 0.5 && indirect > 3)) continue;
      const loc = figure.label + (figure.page ? " · 期刊第 " + figure.page + " 页" : "");
      const source = sourceFor(paper, figure.anchor, loc);
      if (figure.sourceUrl) source.url = figure.sourceUrl;
      const score = direct + indirect * contextWeight + articleRelevance + (figure.asset ? 1.1 : 0);
      figures.push({ score, match: { id: paper.doi + ":f" + position, kind: "figure", source, text: figure.caption.slice(0, 600), asset: figure.asset, hint: figure.hint } });
    }
  }
  function ranked<T extends LiteratureMatch>(entries: { score: number; match: T }[], limit: number, perPaper: number) {
    const counts = new Map<string, number>();
    return entries.sort((a, b) => b.score - a.score).filter(({ match }) => {
      const count = counts.get(match.source.doi) ?? 0;
      if (count >= perPaper) return false;
      counts.set(match.source.doi, count + 1);
      return true;
    }).slice(0, limit).map(({ match }) => match);
  }
  return [...ranked(passages, 10, 6), ...ranked(figures, 6, 4)];
}

const wantsFigure = /原图|截图|配图|图[表片]|给.{0,4}图|实验图|figure|screenshot/i;
const wantsPassage = /原文|原段落|原句|原话|节选|引文|摘录|passage|quote|verbatim|excerpt/i;

function excerpt(text: string, question: string) {
  const query = terms(question);
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z(“])|,\s+(?:but|whereas)\s+/);
  const sentence = sentences.sort((a, b) => points(query, words(b)) - points(query, words(a)))[0];
  const parts = sentence.split(/\s+/);
  // Keep the displayed words contiguous so the excerpt can be checked against the source.
  const length = 24;
  const offset = parts.length > length
    ? parts.findIndex(part => points(query, words(part)) > 2.4) : 0;
  const start = Math.max(0, Math.min(offset - 5, parts.length - length));
  return { quote: parts.slice(start, start + length).join(" "), shortened: start > 0 || parts.length > length };
}

export function selectLiterature(question: string, matches: LiteratureMatch[], ids: unknown[]): LiteratureEvidence[] {
  const selected = [...new Set(ids)].map(id => matches.find(match => match.id === id)).filter(match => match !== undefined);
  const passages = selected.filter((match): match is TextMatch => match.kind === "passage");
  const figures = selected.filter((match): match is FigureMatch => match.kind === "figure");
  const cited = new Set(selected.map(match => match.source.doi));
  if (wantsPassage.test(question) && !passages.some(match => match.quote)) {
    const eligible = matches.filter((match): match is TextMatch => match.kind === "passage" && match.quote);
    const substitute = eligible.find(match => cited.has(match.source.doi));
    if (substitute) passages.unshift(substitute);
  }
  if (wantsFigure.test(question) && !figures.length) {
    const eligible = matches.filter((match): match is FigureMatch => match.kind === "figure");
    const substitute = eligible.find(match => cited.has(match.source.doi) && match.asset)
      ?? eligible.find(match => cited.has(match.source.doi));
    if (substitute) figures.push(substitute);
  }
  const output: LiteratureEvidence[] = [];
  const quoted = new Set<string>();
  for (const match of passages.sort((a, b) => Number(b.quote) - Number(a.quote))) {
    if (quoted.has(match.source.doi)) continue;
    quoted.add(match.source.doi);
    const extract = match.quote ? excerpt(match.text, question) : undefined;
    const source = extract && !match.source.url.includes("#")
      ? { ...match.source, url: match.source.url + "#:~:text=" + encodeURIComponent(extract.quote) }
      : match.source;
    output.push({ kind: "passage", source, ...extract });
    if (output.length >= 2) break;
  }
  for (const match of figures.slice(0, 2)) {
    output.push({ kind: "figure", source: match.source, asset: match.asset ?? undefined, hint: match.hint });
  }
  return output;
}
