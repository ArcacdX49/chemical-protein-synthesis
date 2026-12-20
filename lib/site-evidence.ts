import { furtherReading } from "./further-reading";
import { timelineMilestones } from "./timeline-milestones";

export type Evidence = {
  id: string; title: string; keywords: string[]; answer: string;
  target: string; step?: string; source: string;
};

const review = "Agouridas 等, Chem. Rev. 2019, 119, 7328–7443";
const histoneSource = "Kamo 等，Chem. Sci. 2021, 12, 5926–5937. DOI 10.1039/D1SC00731A";
export const evidence: Evidence[] = [
  ...timelineMilestones.map(item => ({
    id: item.id === "year-2011" ? "hydrazide-donor" : item.id,
    title: item.yearLabel + " · " + item.title,
    keywords: [...item.keywords, item.doi, ...(item.year >= 2020 ? ["最新进展", "近期研究"] : [])],
    answer: [item.summary, item.takeaway, "context" in item ? item.context.text : ""].join(" ").trim(),
    target: "#" + item.id, source: item.authors + "，" + item.journal + " " + item.year + "，" + item.locator + "。DOI " + item.doi,
  })),

  { id:"benefits", title:"化学法合成蛋白质的价值", keywords:["化学法","化学合成","好处","优势","优点","价值","意义","蛋白质","蛋白","合成"], answer:"网站指出，化学合成可以获得生物表达不易直接提供的蛋白质结构。片段选择性连接支持位点特异修饰、D-蛋白与蛋白偶联物的构建，也能通过多片段逐次组装扩展目标长度。", target:"#applications", source:review+", pp. 7332, 7346" },
  { id:"early", title:"早期水相硫酯反应", keywords:["历史","早期","1953","1951","wieland","水相","缬氨酸"], answer:"1951—1953 年，Wieland 团队的氨基酸硫酯模型反应显示，半胱氨酸在水相中具有较高反应性。硫醇交换后发生分子内酰基迁移的解释，已包含后来天然化学连接的核心逻辑；它仍属于早期模型反应。", target:"#year-1953", source:"Wieland 等, Liebigs Ann. Chem. 1953, 583, 129–148；"+review+", p. 7332" },
  { id:"ncl1994", title:"1994 年天然化学连接", keywords:["1994","dawson","kent","天然化学连接","ncl","未保护","建立","发明"], answer:"1994 年，Dawson、Muir、Clark-Lewis 与 Kent 报道天然化学连接：C 端肽硫酯与 N 端半胱氨酸肽在水中反应，最终形成天然酰胺键，使未保护肽段的选择性组装成为可能。", target:"#year-1994", source:"Dawson 等, Science 1994, 266, 776–779；"+review+", p. 7330" },
  { id:"growth", title:"合成蛋白数量与方法使用统计", keywords:["统计","增长","2018","2011","90.7","1196","figure 2","数据","数量"], answer:"综述汇总的 1994—2018 年数据呈现化学合成蛋白数量增长的趋势。其 2011—2018 年统计中，NCL 及扩展方法占 1196 次连接实例的 90.7%。产量趋势图使用三年移动平均，趋势不能单独证明增长完全由 NCL 造成。", target:"#year-2018", source:review+", p. 7331" },
  { id:"overview", title:"天然化学连接的总体机理", keywords:["机理","原理","如何连接","怎么连接","为什么能","ncl","天然化学连接","蛋白质化学合成","肽键","步骤"], answer:"经典 NCL 以肽硫酯为酰基供体，以 N 端半胱氨酸肽为受体。半胱氨酸的硫醇通过可逆交换形成硫酯中间体。中间体的分子内酰基迁移由游离氨基参与，生成天然酰胺键。", target:"#mechanism", source:review+", p. 7361" },
  { id:"donor", title:"肽硫酯供体", keywords:["硫酯","供体","酰基","共振","figure 6","反应性"], answer:"与酰胺相比，硫酯的共振给电子作用较弱，因此更容易接受亲核进攻，并在片段连接中担当酰基供体。具体速率还取决于取代基、离去基和反应条件。", target:"#mechanism", step:"donor", source:review+", p. 7335" },
  { id:"acceptor", title:"N 端半胱氨酸受体", keywords:["半胱氨酸","受体","硫醇","氨基","双位点","电离","scheme 12"], answer:"N 端半胱氨酸具有相邻的硫醇和氨基：硫醇负责初始捕获，氨基则在后续分子内迁移中形成酰胺键。电离状态会影响反应。", target:"#mechanism", step:"acceptor", source:review+", p. 7350" },
  { id:"exchange", title:"可逆硫醇交换", keywords:["交换","捕获","可逆","四面体","中间体","scheme 23"], answer:"半胱氨酸硫醇与肽硫酯交换，形成硫酯连接的中间体。综述用经过四面体中间体的逐步路径解释其可逆性；该中间体是机理模型，初始捕获并非最终稳定肽键。", target:"#mechanism", step:"exchange", source:review+", p. 7362" },
  { id:"shift", title:"分子内酰基迁移", keywords:["迁移","重排","硫到氮","酰胺键","肽键","scheme 37","最终成键"], answer:"硫酯中间体的酰基在分子内由硫原子迁移至氮原子，形成天然酰胺键。这一步使可逆捕获通向更稳定的连接产物。", target:"#mechanism", step:"shift", source:review+", p. 7373" },
  { id:"kinetics", title:"硫醇交换的速率证据", keywords:["速率","动力学","brønsted","bronsted","hupe","jencks","figure 33","证据"], answer:"模型硫酯与不同硫醇的 Brønsted 关系并非单一直线。综述用四面体中间体的稳态处理解释这条曲线。曲线数据来自模型反应，不能直接用于推定所有肽段的反应速率。", target:"#evidence", source:"Hupe 与 Jencks, J. Am. Chem. Soc. 1977, 99, 451–464；"+review+", p. 7363" },
  { id:"catalysis", title:"亲核催化", keywords:["催化","亲核","催化剂","活泼","figure 35","Johnson","ja058344i"], answer:"硫醇添加剂通过交换生成更易参与半胱氨酸捕获的硫酯。Johnson 和 Kent 的肽段实验比较了添加剂参与硫酯交换及作为离去基的能力。两者共同影响催化效果。", target:"#evidence-reading", source:"Johnson 和 Kent, J. Am. Chem. Soc. 2006, 128, 6640–6646. DOI 10.1021/ja058344i" },
  { id:"applications", title:"蛋白质化学合成应用", keywords:["应用","用途","修饰","标记","d-蛋白","偶联","脂质","寡核苷酸","figure 3"], answer:"网站概述了三类合成应用：在特定位点引入标记或翻译后修饰；构建 D-蛋白及与脂质、寡核苷酸等偶联的分子；通过多片段组装获得更长目标。", target:"#applications", source:review+", p. 7332" },
  { id:"multisegment", title:"多片段逐次组装", keywords:["多片段","潜伏硫酯","逐次","组装","scheme 5","纯化","再激活"], answer:"潜伏硫酯可经历连接、纯化与再激活，使两个片段的连接扩展为多片段逐次组装。", target:"#applications", source:review+", p. 7346" },
  {
    id: "peptide-cycle", title: "树脂上的肽段制备",
    keywords: ["肽段怎么做", "肽段怎么制备", "肽链怎么做", "固相肽合成", "SPPS", "Fmoc", "树脂", "氨基酸怎么接", "保护基", "链延长", "洗涤", "偶联", "C端到N端"],
    answer: "固相肽合成把目标肽的 C 端残基通过连接臂固定在树脂上。解除游离端的临时氨基保护，侧链仍保持兼容的保护状态。待接氨基酸的活化羧基与游离氨基形成新肽键，肽链由 N 端延长。洗涤带走可溶的过量试剂。组装完成后切离，得到粗肽。",
    target: "#peptide-cycle", source: "Amblard 等，Mol. Biotechnol. 2006, 33, 239–254. DOI 10.1385/MB:33:3:239",
  },
  {
    id: "peptide-termini", title: "肽段端基与硫酯前体",
    keywords: ["肽段端基", "肽链末端", "硫酯怎么", "制成硫酯", "C端硫酯", "末端硫酯", "肽酰肼", "硫酯前体", "肽酸", "肽酰胺", "连接臂"],
    answer: "不同连接臂可使切离产物保留 C 端羧酸或酰胺。对于经典 NCL，供体需具有 C 端肽硫酯，受体需具有可用的 N 端半胱氨酸。常规 Fmoc 循环与直接携带硫酯有兼容性问题，常在肽段制备中保留稳定前体，例如肽酰肼，并在后续需要时转成硫酯。",
    target: "#peptide-termini", source: "Amblard 等，Mol. Biotechnol. 2006, 33, 239–254；Behrendt 等，J. Pept. Sci. 2016, 22, 4–27. DOI 10.1002/psc.2836",
  },
  {
    id: "peptide-quality", title: "粗肽纯化与鉴定",
    keywords: ["粗肽", "切离", "缺失肽", "聚集", "肽段纯化", "反相色谱", "液相色谱", "质谱", "肽段鉴定", "纯度"],
    answer: "固相上某些肽链会聚集，造成偶联不完全。连在树脂上的缺失肽可能与目标同时释放。制备型反相色谱用于分离目标肽与杂质，分析色谱评估所用条件下的样品组成，质谱核对分子质量。肽段通过相应的纯化和表征才能用于后续组装。",
    target: "#peptide-quality", source: "Paravizzini 等，Angew. Chem. Int. Ed. 2025, 64, e202509939；Ferrazzano 等，Green Chem. 2022, 24, 975–1020",
  },
  {
    id: "spps", title: "Merrifield 的固相肽合成",
    keywords: ["spps", "固相", "树脂", "去保护", "偶联", "merrifield", "1963"],
    answer: "固相肽合成把增长中的肽链固定在树脂上，重复去除末端保护基、偶联和洗涤，最终释放肽段。Merrifield 的 1963 年论文用四肽示范。它负责制备片段，天然化学连接负责组装片段。",
    target: "#year-1963", source: "Merrifield, J. Am. Chem. Soc. 1963, 85, 2149–2154. DOI: 10.1021/ja00897a025",
  },
  {
    id: "evidence-reading", title: "怎样区分机理模型与实验观察",
    keywords: ["机理证据", "机理模型", "模型底物", "实测", "斜率", "中间体"],
    answer: "机理图用四面体中间体解释可逆交换。模型底物的速率曲线变化与中间体形成和分解的相对贡献有关。肽段连接实验支持硫醇添加剂参与交换。模型底物结果不能当作具体肽段的速率，具体目标是否制成还需产物证据。",
    target: "#evidence-reading", source: review + ", pp. 7362–7364",
  },
  {
    id: "h12-design", title: "组蛋白 H1.2 的分段与位点设计",
    keywords: ["H1.2", "H12", "组蛋白", "Kamo", "2021", "212 残基", "案例", "分段", "切点"],
    answer: "Kamo 等用五个 Fmoc 固相合成肽段制备 212 残基的链接组蛋白 H1.2。研究以带有目标修饰的肽段替换未修饰的对应肽段，制备第 53 位精氨酸瓜氨酸化和第 172 位丝氨酸磷酸化的两种单修饰体。",
    target: "#h12-design", source: histoneSource,
  },
  {
    id: "h12-assembly", title: "H1.2 的四次连接与去硫",
    keywords: ["H1.2", "H12", "四次", "片段", "肽段制备", "去保护", "钌", "丙氨酸", "去硫", "全长"],
    answer: "五个合成肽段经四次天然化学连接组装。钌催化去保护与连接条件相容，便于暴露所需的半胱氨酸。去硫使连接处临时使用的半胱氨酸恢复为原序列的丙氨酸。反相色谱用于分离全长产物。",
    target: "#h12-assembly", source: histoneSource,
  },
  {
    id: "h12-data", title: "H1.2 的产物鉴定与核小体结合",
    keywords: ["H1.2", "H12", "组蛋白", "验证", "质谱", "色谱", "全长", "核小体", "EMSA", "瓜氨酸化", "磷酸化", "R53", "S172"],
    answer: "论文用反相色谱与质谱核对全长组蛋白样品。体外电泳迁移实验中，未修饰的合成 H1.2 与重组蛋白均能和核小体组装。第 53 位精氨酸瓜氨酸化降低核小体结合，第 172 位丝氨酸磷酸化的影响较小。该实验支持体外结合差异，细胞内的作用需另行验证。",
    target: "#h12-data", source: histoneSource,
  },
  {
    id: "method-choice", title: "全化学合成、半合成与重组表达的选择",
    keywords: ["选型", "选择路线", "半合成", "表达", "epl", "去硫", "局限", "收率", "溶解性"],
    answer: "目标需要精确修饰、确定糖型或非天然构型时可评估全化学合成。改造集中于少量残基且其余部分易表达时可评估半合成。表达体系能满足序列、修饰、功能和样品量要求时，重组表达适合规模制备。经典 NCL 的受体需要 N 端半胱氨酸。连接后去硫可将临时引入的半胱氨酸转为丙氨酸，其他半胱氨酸的保留需要另行评估。",
    target: "#method-choice", source: "Muir 等, Proc. Natl. Acad. Sci. U.S.A. 1998, 95, 6705–6710；Yan 与 Dawson, J. Am. Chem. Soc. 2001, 123, 526–533",
  },
  {
    id: "epo-example", title: "单一糖型 EPO 的应用案例",
    keywords: ["epo", "促红细胞生成素", "糖型", "糖基化", "糖蛋白", "wang", "2013"],
    answer: "Wang 等用带指定糖链的肽段组装促红细胞生成素的全长链，折叠得到单一糖型产物。该产物有三个 N 连接糖基化位点和一个 O 连接糖基化位点。作者以市售 EPO 制剂作对照，测定小鼠外周血网织红细胞数。",
    target: "#epo-example", source: "Wang 等, Science 2013, 342, 1357–1360. DOI: 10.1126/science.1245095",
  },
  {
    id: "epo-glycoform-comparison", title: "EPO 糖链位置、数目与小鼠实验",
    keywords: ["epo", "糖基化组合", "糖链位置", "红细胞压积", "圆二色谱", "Murakami", "2016", "五种糖型"],
    answer: "Murakami 等用六个合成片段和五次天然化学连接构建五种不同的 N 糖基化组合，质谱和圆二色谱用于核对产物质量和二级结构。小鼠实验以红细胞压积为读数，三处 N 位点均带糖链的样品在五种合成糖型中表现最强。该论文比较的是特定样品与实验条件，Wang 等 2013 年论文采用不同样品和网织红细胞指标。",
    target: "#epo-example", source: "Murakami 等, Sci. Adv. 2016, 2, e1500678. DOI 10.1126/sciadv.1500678",
  },
  {
    id: "junction-reactivity", title: "供体末端残基与连接速率",
    keywords: ["Hackeng", "接点速率", "供体末端", "缬氨酸", "异亮氨酸", "脯氨酸", "10.1073/pnas.96.18.10068"],
    answer: "Hackeng 等用模型肽比较二十种硫酯末端残基的连接反应性。缬氨酸、异亮氨酸和脯氨酸在所测模型体系中连接较慢，可将这一观察作为筛选切点的依据之一。",
    target: "#h12-design", source: "Hackeng 等, Proc. Natl. Acad. Sci. U.S.A. 1999, 96, 10068–10073. DOI 10.1073/pnas.96.18.10068",
  },
  {
    id: "further-reading", title: "拓展阅读",
    keywords: ["拓展阅读", "知识库", "推荐文献", "论文推荐", "文献库"],
    answer: "拓展阅读按反应性与机理、肽段与硫酯供体、连接与组装、结构与功能应用及专题综述整理。可用作者、题名、关键词或 DOI 查找相关论文。",
    target: "#further-reading", source: "拓展阅读目录",
  },
];

export function candidates(question: string, priorTopics: string[] = []): Evidence[] {
  const normalize = (text: string) => text.toLowerCase().normalize("NFKC").replace(/[‐‑–—]/g, "-").replace(/\s+/g, "");
  const q = normalize(question);
  const prior = priorTopics.map(normalize);
  const score = (keywords: string[]) => keywords.reduce((total, word) => {
    const key = normalize(word);
    const previous = prior.findIndex(topic => topic.includes(key));
    const weight = q.includes(key) ? 3 : previous === -1 ? 0 : 1 / (previous + 1);
    return total + Math.max(1, word.length / 2) * weight;
  }, 0);
  const readingMatches = furtherReading.map(paper => ({
    score: score([paper.title, paper.doi, paper.authors.split(",")[0], ...paper.keywords]),
    card: {
      id: `reading-${paper.id}`, title: paper.title, keywords: paper.keywords, answer: paper.note,
      target: `#reading-${paper.id}`, source: `${paper.journal} ${paper.year}, ${paper.volume}, ${paper.locator}. DOI ${paper.doi}`,
    },
  })).filter(match => match.score > 0).sort((a, b) => b.score - a.score).slice(0, 6);
  return [...evidence.map(card => ({ card, score: score(card.keywords) })), ...readingMatches]
    .sort((a, b) => b.score - a.score).map(match => match.card);
}
