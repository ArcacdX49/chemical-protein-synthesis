import { literatureFigureHtml, type LiteratureFigure } from "./literature-figure";
import { termHtml } from "./glossary";

const wang = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4080428/";
const murakami = "https://doi.org/10.1126/sciadv.1500678";
const citation = "Murakami 等，Sci. Adv. 2016, 2, e1500678。图像裁自原文，CC BY-NC 4.0。";
const links = [
  { label: "Murakami 等 · 2016", url: murakami },
  { label: "CC BY-NC 4.0", url: "https://creativecommons.org/licenses/by-nc/4.0/" },
];

const figures: Omit<LiteratureFigure, "citation" | "links">[] = [
  {
    asset: "epo-glycoform-design.png", width: 1276, height: 856,
    title: "糖链位置决定待比较的样品",
    alt: "EPO 多肽链上的三个天然 N 糖基化位点、二硫键与化学连接位置",
    note: "三个彩色标记对应第 24、38、83 位天冬酰胺的糖链。红圈标出片段连接位置，虚线表示二硫键。图示构建体的第 78 位为丙氨酸。",
  },
  {
    asset: "epo-glycoform-assembly.png", width: 1472, height: 1828,
    title: "六段肽组装成五种不同糖型",
    alt: "六个 EPO 肽段经五次天然化学连接形成全长链，图下方列出五种折叠糖型",
    note: "五次天然化学连接将六段肽组装成全长链。更换带糖或不带糖的起始片段，可以控制三处 N 糖基化位点的占据情况。底部样品编号 2 至 6 对应五种糖型。",
  },
  {
    asset: "epo-glycoform-characterization.png", width: 1732, height: 1276,
    title: "五种 EPO 糖型的鉴定与结构比较",
    alt: "左侧为五种 EPO 糖型的电喷雾质谱，右上为样品 2 的反相高效液相色谱，右下为五种糖型的圆二色谱",
    guide: [
      { x: 9.9, y: 7.8, title: "左侧 · 电喷雾质谱", detail: "用五种糖型的离子峰核对样品 2 至 6 的分子质量。" },
      { x: 69.5, y: 8.8, title: "右上 · 反相高效液相色谱", detail: "主峰标为样品 2，展示该糖型在反相色谱中的分离结果。" },
      { x: 73, y: 48.2, title: "右下 · 圆二色谱", detail: "五条曲线的谱形相近，支持这些糖型具有相似的二级结构。" },
    ],
  },
  {
    asset: "epo-glycoform-activity.png", width: 784, height: 604,
    title: "小鼠实验用红细胞压积比较糖型",
    alt: "柱状图比较五种合成糖型、错误折叠样品、混合物和对照组的小鼠红细胞压积",
    note: "纵轴为小鼠红细胞压积。蓝、橙、绿、紫依次表示第 0、2、5、7 天。样品 2 在五种合成糖型中反应最强，商品对照 EPOGIN 的反应更强。样品 7 为错误折叠对照，样品 8 为五种糖型的混合物。",
  },
];

export const epoCaseHtml = `
<article class="reading-panel" id="epo-example">
  <h3>化学合成让 EPO 糖链的作用可以逐项比较</h3>
  <p>2013 年，Wang 等合成了糖型明确的促红细胞生成素（EPO）。样品在三个天然 N 糖基化位点与一个 O 糖基化位点均带有指定糖链。小鼠外周血网织红细胞计数用于检验体内活性。</p>
  <p class="source-line epo-reference-links">
    <a href="${wang}#F1" target="_blank" rel="noopener noreferrer">2013 年原文 · 糖型设计</a>
    <a href="${wang}#F3" target="_blank" rel="noopener noreferrer">全长合成路线</a>
    <a href="${wang}#F4" target="_blank" rel="noopener noreferrer">小鼠网织红细胞数据</a>
  </p>
  <h4>2016 年研究比较五种 N 糖基化组合</h4>
  <p>Murakami 等控制同一蛋白骨架上三处 N 糖链的位置与数目。作者对组装和折叠后的样品进行质谱、色谱与${termHtml("cd")}表征，并用小鼠红细胞压积比较不同糖型的活性。</p>
  <div class="epo-figures">
    ${figures.map(figure => literatureFigureHtml({ ...figure, citation, links })).join("")}
  </div>
  <div class="evidence-note"><b>读图结论。</b>在这组样品和试验条件下，糖链的位置和数量都与读数有关。两篇论文采用不同的样品与观察指标。</div>
</article>`;
