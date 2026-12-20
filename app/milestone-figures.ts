import type { TimelineMilestone } from "../lib/timeline-milestones";
import type { LiteratureFigure } from "./literature-figure";

export const h4SynthesisFigure: LiteratureFigure = {
  asset: "timeline-2026-h4-synthesis.svg", width: 700, height: 449,
  title: "H4 的糖基化肽段连接与去硫",
  alt: "含 Leu37 酰肼的 H4 肽段与含临时 Cys38 和带糖 Ser47 的肽段连接。去硫恢复第 38 位丙氨酸。Ser47 保留糖基。",
  note: "据原论文合成路线绘制。第 38 位临时换成半胱氨酸用于连接，去硫后恢复为丙氨酸。第 47 位丝氨酸所带的 GlcNAc 保留。全长 H4 与其他组蛋白和 DNA 重构核小体。",
  citation: "依据 Han、Zhu 等的 H4 合成路线绘制。Nat. Synth. 2026, 5, 1724–1735。",
  links: [
    { label: "Han、Zhu 等 · H4 合成原图", url: "https://www.nature.com/articles/s44160-026-01121-5/figures/5" },
  ],
};

export const milestoneFigures = {
  "year-1969": {
    asset: "timeline-1969-rnase-activity.svg", width: 700, height: 348,
    title: "合成 RNase A 能催化 RNA 分解",
    alt: "1971 年实验的 RNA 底物比活性对比图。天然酶为 100%，纯化合成酶为 78%。",
    note: "据 1971 年完整实验报告的数据绘制。比活性比较的是单位酶量的催化活性。",
    citation: "依据 Gutte 与 Merrifield 详细实验报告的数据绘制。J. Biol. Chem. 1971, 246, 1922–1941。另见 Merrifield 诺贝尔演讲第 162 页。",
    links: [
      { label: "Gutte 与 Merrifield · 1971 年原始数据", url: "https://doi.org/10.1016/S0021-9258(18)62396-8" },
      { label: "Merrifield · 底物活性数据", url: "https://www.nobelprize.org/uploads/2018/06/merrifield-lecture.pdf#page=14" },
    ],
  },
  "year-2001": {
    asset: "timeline-2001-cys-to-ala.png", width: 477, height: 518,
    title: "接点处的半胱氨酸经去硫变为丙氨酸",
    alt: "上方接点为带硫醇侧链的半胱氨酸，下方为去硫得到的丙氨酸，两侧肽段及主链肽键均保留。",
    note: "橙色和蓝色是已连接的两段肽。去硫改变接点处的侧链，主链肽键保留。图中的金属去硫对应早期路线。",
    citation: "图源 Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，第 7400 页。该图概括 Yan 与 Dawson 的连接后去硫。",
    links: [
      { label: "Yan 与 Dawson · 2001 年原始研究", url: "https://doi.org/10.1021/ja003265m" },
      { label: "Agouridas 等 · 综述图源", url: "https://doi.org/10.1021/acs.chemrev.8b00712" },
    ],
  },
  "year-2011": {
    asset: "timeline-2011-hydrazide-ligation.png", width: 1532, height: 447,
    title: "保留在链端的酰肼可用于下一轮连接",
    alt: "综述路线图。上排肽段连接后保留 C 端酰肼，右上标示端基活化和硫醇捕获，下排肽硫酯与第三段肽连接。",
    guide: [
      { x: 64, y: 9, title: "上排保留酰肼", detail: "前两段肽已连接。右端的酰肼可以保留到下一轮。" },
      { x: 94, y: 9, title: "右上活化供体", detail: "酸性亚硝酸钠活化酰肼。硫醇捕获活化产物，得到左下括号中的肽硫酯。" },
      { x: 72, y: 88, title: "下排继续延长", detail: "肽硫酯和下一段肽发生天然化学连接，产物仍可保留新的 C 端酰肼。" },
    ],
    citation: "图源 Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，第 7346 页。原始工作见 Fang 等，Angew. Chem. Int. Ed. 2011, 50, 7645–7649。",
    links: [
      { label: "Fang 等 · 2011 年原始研究", url: "https://doi.org/10.1002/anie.201100996" },
      { label: "Agouridas 等 · 综述图源", url: "https://doi.org/10.1021/acs.chemrev.8b00712" },
    ],
  },
  "year-2020": {
    asset: "timeline-2020-afps-workflow.png", width: 1758, height: 585,
    title: "自动流动合成、纯化与折叠",
    alt: "作者稿示意图标示自动流动合成装置、肽链延长、纯化与折叠所得蛋白",
    note: "流动装置在固相载体上逐残基延长肽链。右侧示意纯化与折叠所得的蛋白质，活性证据来自独立实验。",
    citation: "Hartrampf 等，Science 2020, 368, 980–987。裁自 MIT 收录的作者稿，CC BY-NC-SA 4.0。",
    links: [
      { label: "Hartrampf 等 · 2020 作者稿", url: "https://hdl.handle.net/1721.1/128762" },
      { label: "CC BY-NC-SA 4.0", url: "https://creativecommons.org/licenses/by-nc-sa/4.0/" },
    ],
  },
  "year-2025": {
    asset: "timeline-2025-kaha-ubiquitin.png", width: 2500, height: 1964,
    title: "KAHA 连接制备选择性保护的泛素单体",
    alt: "泛素片段组装原图，展示亮氨酸与异亮氨酸之间的接点、反应色谱和纯化产物的质谱",
    guide: [
      { x: 4.5, y: 43, title: "左侧的酮酸肽段", detail: "泛素前段的第 43 位对应亮氨酸，在肽段末端带有 α‑酮酸基团。" },
      { x: 32.1, y: 41, title: "中部的羟胺肽段", detail: "另一段含第 44 位异亮氨酸对应的环状羟胺。连接在这两个位置之间形成主链酰胺键。" },
      { x: 97, y: 43, title: "右侧跟踪产物", detail: "反应色谱中可观察 10a 产物峰。右下的色谱和高分辨质谱用于核对纯化后的 10a。" },
    ],
    citation: "Han 等，J. Am. Chem. Soc. 2025, 147, 34238–34243。原图等比例缩小，CC BY 4.0。",
    links: [
      { label: "Han 等 · 2025", url: "https://doi.org/10.1021/jacs.5c11881" },
      { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
    ],
  },
  "year-2026-jul": {
    asset: "nucleosome-h4s47-profile.png", width: 1419, height: 1109,
    title: "糖基化组蛋白 H4 重构的核小体",
    alt: "依据 9XSF 坐标绘制的核小体模型，青绿色 DNA 缠绕组蛋白，两处金色糖基位于砖红色 H4 上",
    note: "青绿色为 DNA，砖红色为两条 H4，金色标出第 47 位丝氨酸上的糖基。模型依据该论文公开的冷冻电镜结构绘制，展示重构产物与修饰位置。",
    citation: "依据 Han、Zhu 等公开的冷冻电镜模型 PDB 9XSF 绘制。Nat. Synth. 2026, 5, 1724–1735。坐标采用 CC0。",
    links: [
      { label: "PDB 9XSF · 结构坐标", url: "https://www.rcsb.org/structure/9XSF" },
      { label: "出版方原图 · H4 合成与表征", url: "https://www.nature.com/articles/s44160-026-01121-5/figures/5" },
    ],
  },
  "year-2026-oct": {
    asset: "trunschke-mdpe-mucin.png", width: 1639, height: 810,
    title: "黏蛋白糖肽可在带糖位点连接",
    alt: "黏蛋白肽段在带糖丝氨酸处的连接示意图及反相色谱原图",
    guide: [
      { x: 8, y: 51, title: "左侧两段糖肽", detail: "171 以甘氨酸酰肼结尾。172 的连接端是已带糖的丝氨酸，并装有 MDPE 辅助基。黄色符号标记糖基。" },
      { x: 48, y: 33.7, title: "接合得到 173", detail: "乙酰丙酮活化酰肼。两段在甘氨酸和带糖丝氨酸之间连成主链，产物仍带 MDPE。" },
      { x: 78, y: 43.8, title: "去除辅助基得到 174", detail: "右侧向下的箭头标记去除 MDPE。丝氨酸侧链原有的糖基保留。" },
      { x: 48.2, y: 66.6, title: "下排用色谱核对", detail: "E、F 对应两段起始肽，G 对应带 MDPE 的连接产物，H 对应去除辅助基后的糖肽。" },
    ],
    citation: "裁自 Trunschke，2026 年博士论文，第 95 页，CC BY 4.0。相关期刊研究发表于 Angew. Chem. Int. Ed. 2026, e7203760。",
    links: [
      { label: "Trunschke · 博士论文第 95 页", url: "https://edoc.hu-berlin.de/server/api/core/bitstreams/15437384-1c45-46e5-8e4f-040727e16a56/content#page=109" },
      { label: "期刊原文", url: "https://doi.org/10.1002/anie.7203760" },
      { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
    ],
  },
} satisfies Record<TimelineMilestone["id"], LiteratureFigure>;
