import { termHtml } from "./glossary";
import { figureGuideHtml, figureImageHtml, type FigureGuide } from "./literature-figure";

const source = "Kamo 等，Chem. Sci. 2021, 12, 5926–5937";
const doi = "https://doi.org/10.1039/D1SC00731A";
const routeGuide: FigureGuide = [
  { x: 35, y: 20, title: "五段肽", detail: "顶排深蓝色条是五个起始肽段。三段的连接端暂时由保护基封闭。" },
  { x: 74.3, y: 22.55, title: "四次连接", detail: "右上两段开始组装。钌催化去保护开放下一处连接端，逐段延长。" },
  { x: 42.1, y: 89.3, title: "去硫恢复目标序列", detail: "全长产物中的临时半胱氨酸转为原序列的丙氨酸。" },
];

function caseFigure(file: string, title: string, description: string, page: number, width: number, height: number, guide?: FigureGuide) {
  return `<figure class="paper-figure case-figure">
    <button class="image-button" type="button" data-image="/assets/${file}.png" data-caption="${title}" data-cite="${source}，第 ${page} 页。原图裁切，CC BY-NC 3.0。" aria-label="放大${title}">
      ${figureImageHtml({ asset: `${file}.png`, width, height, alt: description, guide })}
      <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
    </button>
    <figcaption>${title}${figureGuideHtml(guide)}</figcaption>
  </figure>`;
}

export const histoneCaseHtml = `
<section id="h12-case" class="content-section case-section" data-nav="h12-case">
  <div class="section-heading">
    <h2>组蛋白 H1.2 的全化学合成</h2>
    <p class="section-intro">Kamo 等用天然化学连接组装了 212 残基的链接组蛋白 H1.2。研究分别制备未修饰、精氨酸瓜氨酸化和丝氨酸磷酸化的样品，通过体外实验比较这些修饰对核小体结合的影响。</p>
  </div>
  <div class="case-layout">
    <div class="case-steps">
      <article id="h12-design">
        <h3>五个肽段保留了修饰位点的可控性</h3>
        <p>作者把 H1.2 拆成五段。含有第 53 位精氨酸和第 172 位丝氨酸的片段，可以在固相制备时引入瓜氨酸或磷酸化丝氨酸。替换相应片段即可制备单一修饰体，其他片段沿用同一设计。</p>
      </article>
      <article id="h12-fragments">
        <h3>片段端基决定可用的连接顺序</h3>
        <p>五段由 Fmoc 固相肽合成制备。路线用硫酯提供酰基，连接所需的 N 端半胱氨酸可暂时由保护基封闭。钌催化去保护与天然化学连接条件相容，让中间片段的连接端按路线需要开放。</p>
      </article>
      <article id="h12-assembly">
        <h3>四次连接组装全长链，去硫恢复原序列</h3>
        <p>设计中的临时半胱氨酸参与捕获和分子内酰基迁移。四处肽键形成后，${termHtml("desulfurization")}将这些残基转为原序列的丙氨酸。反相高效液相色谱用于分离全长产物。<a href="#mechanism-steps">查看天然化学连接的成键过程</a>。</p>
      </article>
    </div>
    <div>${caseFigure("h12-route", "五段肽的连接路线", "五个 H1.2 肽段经过四次连接和去硫形成全长产物", 5930, 2312, 1468, routeGuide)}<p class="source-line">路线图保留原文标注。个别残基编号与正文不一致，编号以论文正文为准。</p></div>
  </div>
  <div class="case-data" id="h12-data">
    <h3>全长链鉴定与核小体结合是两项独立证据</h3>
    <div class="case-data-grid h12-data-grid">
      ${caseFigure("h12-product", "全长 H1.2 的纯化与质谱", "全长组蛋白样品的色谱和质谱", 5930, 772, 272)}
      ${caseFigure("h12-binding", "核小体结合实验", "凝胶迁移实验，比较未修饰、精氨酸瓜氨酸化和丝氨酸磷酸化的组蛋白 H1.2", 5932, 1184, 772)}
    </div>
    <div class="reading-grid verification-grid">
      <div><h4>色谱检查样品分离</h4><p>色谱记录组装后产物的分离。主峰的保留时间用于追踪纯化，峰的分子身份由质谱补充确认。</p></div>
      <div><h4>质谱核对全长链</h4><p>全长链的实测分子量与理论值相符，支持目标链及修饰的组成。修饰位置由带有指定位点修饰的合成肽段定义。</p></div>
      <div><h4>重组对照检验结合功能</h4><p>电泳迁移率变动实验（${termHtml("emsa")}）中，未修饰的合成蛋白和重组蛋白均与核小体组装。第 53 位精氨酸瓜氨酸化降低了结合，第 172 位丝氨酸磷酸化在该实验中的影响较小。</p></div>
    </div>
    <details class="case-question">
      <summary>体外结合差异能说明什么？</summary>
      <p>同序列的样品用于比较具体修饰对核小体结合的影响。要判断修饰在细胞内是否改变染色质组织，还需要相应的细胞实验证据。</p>
    </details>
  </div>
  <div class="section-citation">案例与裁切图像来自 <a href="${doi}" target="_blank" rel="noopener noreferrer">Kamo 等，<i>Chem. Sci.</i> <b>2021</b>, <i>12</i>, 5926–5937</a>，<a href="https://creativecommons.org/licenses/by-nc/3.0/" target="_blank" rel="noopener noreferrer">CC BY-NC 3.0</a>。</div>
</section>`;
