import { SendHorizontal } from "lucide-react";
import { ClearHistoryDialog, GeneratedGlassActions, GlassButton as Button, GlassSurface as Glass, GlassScrollArea as ScrollArea, SiteSegments, SubmitQuestion } from "./site-glass";
import { renderGlassPage } from "./site-glass-html";
import { additionalReferencesHtml, evidenceReadingHtml, methodChoiceHtml, sppsHistoryHtml } from "./site-additions";
import { furtherReadingHtml } from "./further-reading";
import { peptidePreparationHtml } from "./peptide-preparation";
import { histoneCaseHtml } from "./histone-case";
import { epoCaseHtml } from "./epo-case";
import { termHtml } from "./glossary";
import { h4SynthesisFigure, milestoneFigures } from "./milestone-figures";
import { figureGuideHtml, figureImageHtml, literatureFigureHtml, type FigureGuide } from "./literature-figure";
import { earlyMilestones, recentMilestones, type TimelineMilestone } from "../lib/timeline-milestones";

const mechanismGuide: FigureGuide = [
  { x: 26.6, y: 36.7, title: "硫醇催化", detail: "外加硫醇参与交换，生成较容易被进攻的肽硫酯。" },
  { x: 59.3, y: 21.3, title: "可逆捕获", detail: "半胱氨酸侧链捕获供体。两段肽暂时通过硫酯连接。" },
  { x: 66.2, y: 67.4, title: "分子内酰基迁移", detail: "末端氨基接过酰基，形成主链肽键。" },
];

function timelineNavLink(item: TimelineMilestone) {
  return `<a href="#${item.id}"><span>${item.yearLabel}</span> ${item.navLabel}</a>`;
}

function timelineMilestoneHtml(item: TimelineMilestone) {
  const contextHtml = "context" in item ? `
    <div class="timeline-context">
      <p>${item.context.text}</p>
      <p class="timeline-context-links">${item.context.links.map(({ label, url }) =>
        `<a href="${url}"${url.startsWith("#") ? "" : ' target="_blank" rel="noopener noreferrer"'}>${label}</a>`,
      ).join("")}</p>
    </div>
  ` : "";

  return `
  <article id="${item.id}" class="timeline-item" data-milestone data-search-terms="${item.keywords.join(" ")} ${item.doi}">
    <div class="timeline-date"><span class="timeline-dot"></span><strong><time datetime="${item.date}">${item.yearLabel}</time></strong><small>${item.category}</small></div>
    <div class="timeline-body">
      <h3>${item.title}</h3><p>${item.summary}</p>
      <p class="source-line"><a href="https://doi.org/${item.doi}" target="_blank" rel="noopener noreferrer">${item.authors}，<i>${item.journal}</i> <b>${item.year}</b>，${item.locator}</a></p>
      <div class="evidence-note"><b>${item.takeawayTitle}</b> ${item.takeaway}</div>
      ${contextHtml}
      ${item.id === "year-2026-jul" ? literatureFigureHtml(h4SynthesisFigure) : ""}
    </div>
    ${literatureFigureHtml(milestoneFigures[item.id])}
  </article>
  `;
}


const bodyHtml = `
  <div class="progress" aria-hidden="true"><span id="reading-progress"></span></div>
  <a class="skip-link" href="#main">跳到正文</a>
  <header class="site-header">
    <a class="brand" href="#top" aria-label="回到网站顶部"><span class="brand-mark">NCL</span><span class="brand-text">蛋白质化学合成<br><small>肽段制备与连接</small></span></a>
    <button class="nav-trigger" id="nav-open" type="button" aria-controls="site-nav" aria-expanded="false"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"></path></svg><span>目录</span></button>
    <nav id="site-nav" class="top-nav" aria-label="主导航">
      <a href="#peptide-preparation">肽段制备</a><a href="#history">历史</a><a href="#mechanism">成键机理</a><a href="#evidence">机理证据</a><a href="#h12-case">H1.2 案例</a><a href="#applications">合成应用</a><a href="#references">文献</a><a href="#further-reading">拓展阅读</a>
    </nav>
    <button id="search-open" class="search-trigger" type="button" aria-haspopup="dialog" aria-controls="search-dialog"><span aria-hidden="true"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#search"></use></svg></span><span>搜索</span><kbd>Ctrl K</kbd></button>
  </header>

  <main id="main">
    <section id="top" class="hero section-shell" data-nav="top">
      <div class="hero-copy">

        <h1>蛋白质怎样<br><em>化学合成</em>？</h1>
        <p class="hero-lead">固相肽合成把氨基酸按序做成肽段。天然化学连接在设计的接点形成肽键，组装全长链。组蛋白 H1.2 的案例展示了如何检验产物及其功能。</p>
        <div class="hero-actions"><a class="button button-primary" href="#peptide-preparation">了解肽段制备</a><a class="button button-quiet" href="#mechanism">查看成键机理</a></div>
        ${import.meta.env.MODE === "worker" ? "" : '<p class="access-notice" role="note">禁止所有与 Anthropic 公司有关联的人员访问本站。</p>'}
      </div>
      <figure class="hero-visual synthesis-map">
        <figcaption>蛋白质化学合成的三个环节</figcaption>
        <ol>
          <li><a href="#peptide-preparation">
            <span class="route-diagram" aria-hidden="true"><i class="spps-resin"></i><i class="spps-link"></i><i class="spps-residue"></i><i class="spps-bond"></i><i class="spps-residue spps-added"></i><i class="spps-cap"></i></span>
            <span><strong>制备肽段</strong><small>树脂上逐轮增加氨基酸残基</small></span>
          </a></li>
          <li><a href="#mechanism">
            <span class="route-diagram" aria-hidden="true"><i class="route-fragment"></i><i class="route-junction"></i><i class="route-fragment route-fragment-end"></i></span>
            <span><strong>连接肽段</strong><small>两段肽靠新形成的主链肽键接合</small></span>
          </a></li>
          <li><a href="#h12-data">
            <span class="route-diagram" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24" focusable="false"><use href="./icons.svg#flask-conical"></use></svg></span>
            <span><strong>确认产物</strong><small>核对化学组成并测试功能</small></span>
          </a></li>
        </ol>
      </figure>
      <a class="scroll-cue" href="#history"><span>浏览历史时间线</span><span aria-hidden="true"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#mouse"></use></svg></span></a>
    </section>

    ${peptidePreparationHtml}

    <section id="history" class="content-section history-section" data-nav="history">
      <div class="section-heading"><div><h2>肽段制备与连接方法的历史</h2></div><p class="section-intro">固相肽合成提供指定序列的片段，天然化学连接利用片段端基控制接点。近年的研究延长了可直接制备的肽链，也扩大了连接可接受的端基和侧链修饰范围。</p></div>
      <div class="timeline-nav" role="navigation" aria-label="历史节点">
        <a href="#year-1953"><span>1951–1953</span> 水相模型反应</a><a href="#year-1963"><span>1963</span> 固相肽合成</a>
        ${timelineNavLink(earlyMilestones.ribonuclease)}<a href="#year-1994"><span>1994</span> NCL 的建立</a>
        ${timelineNavLink(earlyMilestones.desulfurization)}${timelineNavLink(earlyMilestones.hydrazide)}
        <a href="#year-2018"><span>1994–2018</span> 历史统计</a>${recentMilestones.map(timelineNavLink).join("")}
      </div>
      <div class="timeline">
        <article id="year-1953" class="timeline-item">
          <div class="timeline-date"><span class="timeline-dot"></span><strong>1951–1953</strong><small>早期实验线索</small></div>
          <div class="timeline-body"><h3>半胱氨酸在水相硫酯反应中表现出选择性</h3><p>Wieland 团队在氨基酸硫酯的水相反应中观察到半胱氨酸的高反应性。硫醇交换产生硫酯中间体，该中间体经分子内酰基迁移生成酰胺。</p><div class="evidence-note"><b>模型反应的意义。</b>同一残基的硫醇和游离氨基分别参与捕获与成键。用于未保护肽段时，还需要制备合适的酰基供体，并证明连接发生在预定位置。</div>
            <p class="source-line"><span>原始研究</span> Wieland, T.; Bokelmann, E.; Bauer, L.; Lang, H. U.; Lau, H. <i>Liebigs Ann. Chem.</i> <b>1953</b>, <i>583</i>, 129–148. <span>图源</span> 综述 p. 7332。</p></div>
          <figure class="paper-figure"><button class="image-button" data-image="assets/scheme-02.png" data-caption="Wieland 等：缬氨酸硫酯与半胱氨酸在水中形成二肽。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7332。" aria-label="放大 缬氨酸与半胱氨酸的模型反应"><img src="assets/scheme-02.png" width="1975" height="785" alt="缬氨酸硫酯和半胱氨酸通过硫酯中间体形成二肽" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>缬氨酸与半胱氨酸的模型反应</figcaption></figure>
        </article>
        ${sppsHistoryHtml}
        ${timelineMilestoneHtml(earlyMilestones.ribonuclease)}
        <article id="year-1994" class="timeline-item">
          <div class="timeline-date"><span class="timeline-dot"></span><strong>1994</strong><small>方法建立</small></div>
          <div class="timeline-body"><h3>未保护肽段可以直接连接</h3><p>Dawson、Muir、Clark-Lewis 和 Kent 报道了天然化学连接。以 C 端肽硫酯和 N 端半胱氨酸肽为底物，反应在水中形成天然主链肽键。连接位点的半胱氨酸仍保有侧链硫醇，可参与二硫键形成。</p><div class="evidence-note"><b>位点选择性。</b>肽段保留其他未保护官能团，连接集中发生在指定的片段接点。</div>
            <p class="source-line"><span>原始研究</span> Dawson, P. E.; Muir, T. W.; Clark-Lewis, I.; Kent, S. B. H. <i>Science</i> <b>1994</b>, <i>266</i>, 776–779. <span>图源</span> 综述 p. 7330。</p></div>
          <figure class="paper-figure paper-wide"><button class="image-button" data-image="assets/figure-01-b.png" data-caption="天然化学连接的可逆硫醇捕获与分子内酰基迁移。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7330。" aria-label="放大 NCL 的成键示意"><img src="assets/figure-01-b.png" width="1846" height="225" alt="NCL 的肽硫酯与 N 端半胱氨酸连接示意" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>NCL 的成键示意</figcaption></figure>
        </article>
        ${timelineMilestoneHtml(earlyMilestones.desulfurization)}
        ${timelineMilestoneHtml(earlyMilestones.hydrazide)}
        <article id="year-2018" class="timeline-item">
          <div class="timeline-date"><span class="timeline-dot"></span><strong>1994–2018</strong><small>历史统计</small></div>
          <div class="timeline-body"><h3>合成蛋白的报道数量持续增长</h3><p>综述所汇总的历史数据呈现 1994—2018 年的增长趋势。另一项 2011—2018 年的统计显示，NCL 及其扩展方法占数据库收录连接实例的 90.7%。这个比例衡量数据库收录实例中的方法使用频率。</p><div class="evidence-note"><b>统计口径。</b>产量趋势用三年移动平均表示。方法使用比例以 2011—2018 年收录的 1196 次连接为分母。同一条蛋白链可能涉及多个连接事件。</div>
            <p class="source-line"><span>数据图源</span> Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443，p. 7331；综述数据来自 PCS database。</p></div>
          <div class="stats-figures"><figure class="paper-figure"><button class="image-button" data-image="assets/figure-02-a.png" data-caption="1994—2018 年每年化学合成蛋白质数量（三年移动平均）。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7331。" aria-label="放大 化学合成蛋白质的报道数"><img src="assets/figure-02-a.png" width="1272" height="642" alt="1994—2018 年合成蛋白质数量的三年移动平均" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>化学合成蛋白质的报道数</figcaption></figure><figure class="paper-figure"><button class="image-button" data-image="assets/figure-02-b.png" data-caption="2011—2018 年不同连接方法的使用频率。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7331。" aria-label="放大 肽段连接方法的使用频率"><img src="assets/figure-02-b.png" width="502" height="642" alt="2011—2018 年的连接实例中，NCL 及扩展方法占 90.7%" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>肽段连接方法的使用频率</figcaption></figure></div>
        </article>
        ${recentMilestones.map(timelineMilestoneHtml).join("")}
      </div>
      <div class="section-citation">各节点标明原始研究和配图来源。早期机理图与历史统计亦见<a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443</a>。</div>
    </section>

    <section id="mechanism" class="content-section mechanism-section" data-nav="mechanism">
      <div class="section-heading"><div><h2>为什么能接成天然肽键？</h2></div><p class="section-intro">硫醇交换生成可逆的${termHtml("thioester")}中间体。中间体的游离 N 端氨基参与分子内${termHtml("acyl-shift")}，形成稳定的主链酰胺键。</p></div>
      <div class="overview-grid"><div class="overview-copy"><h3>经典 NCL 的反应路径</h3><p>肽硫酯提供酰基，N 端半胱氨酸提供相邻的侧链硫醇与游离氨基。这两个位点分别承担捕获和成键。硫醇催化剂会改变交换速率与硫酯物种的分布。</p><div class="method-chip-list"><span>肽硫酯供体</span><span>N 端半胱氨酸</span><span>硫醇交换</span><span>分子内迁移</span></div><p class="source-line"><span>原图</span> p. 7361。</p></div>
        <figure class="paper-figure overview-figure">
          <button class="image-button" type="button" data-image="/assets/figure-32.png" data-caption="天然化学连接的经典机理总览。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7361。" aria-label="放大经典 NCL 机理原图">
            ${figureImageHtml({ asset: "figure-32.png", width: 1467, height: 913, alt: "经典 NCL 机理，包括硫醇催化、可逆捕获与分子内酰基迁移", guide: mechanismGuide })}
            <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
          </button>
          <figcaption>经典 NCL 机理${figureGuideHtml(mechanismGuide)}</figcaption>
        </figure>
      </div>
      <div id="mechanism-steps" class="stepper-wrap">
        <div class="stepper-head"><h3>点击步骤，阅读原图</h3></div>
        <div class="stepper" role="tablist" aria-label="NCL 机理步骤">
          <button class="step-tab is-active" id="tab-donor" role="tab" aria-selected="true" aria-controls="step-panel" data-step="donor"><small>01</small> 供体</button>
          <button class="step-tab" id="tab-acceptor" role="tab" aria-selected="false" tabindex="-1" aria-controls="step-panel" data-step="acceptor"><small>02</small> 受体</button>
          <button class="step-tab" id="tab-exchange" role="tab" aria-selected="false" tabindex="-1" aria-controls="step-panel" data-step="exchange"><small>03</small> 捕获</button>
          <button class="step-tab" id="tab-shift" role="tab" aria-selected="false" tabindex="-1" aria-controls="step-panel" data-step="shift"><small>04</small> 重排</button>
        </div>
        <article class="step-panel" id="step-panel" role="region" aria-labelledby="step-title">
          <div class="step-copy">
            <h4 id="step-title">硫酯让酰基保持可转移性</h4>
            <p id="step-description">与酰胺相比，硫酯的共振给电子作用较弱，因此更容易接受亲核进攻。它是片段连接的酰基供体。制备肽段时需提前设计硫酯或其可活化前体。</p>
            <p id="step-caution" class="step-caution">图中共振形式解释了官能团的电子结构。取代基、离去基和反应条件也会影响速率。</p>
            <p class="source-line"><span>图源</span> <span id="step-source">p. 7335</span></p>
            <p id="step-status" class="step-status" role="status"></p>
          </div>
          <figure class="paper-figure step-figure">
            <button id="step-image-button" type="button" class="image-button" data-image="assets/figure-06.png" data-caption="酰基衍生物的共振形式。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7335。" aria-label="放大当前机理原图">
              <img id="step-image" src="assets/figure-06.png" width="1174" height="427" alt="酰基衍生物的共振式" fetchpriority="low" decoding="async">
              <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
            </button>
            <figcaption id="step-figcaption">酰基衍生物的共振形式</figcaption>
          </figure>
        </article>
      </div>
      <div class="section-citation">机理原图及解释见 <a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443</a>；每一步的来源页码见面板。</div>
    </section>

    <section id="evidence" class="content-section evidence-section" data-nav="evidence"><div class="section-heading"><div><h2>什么证据支持 NCL 机理？</h2></div><p class="section-intro">模型反应的速率曲线有助于判断哪些机理与实验结果相容。四面体中间体是解释这些动力学结果所用的模型。</p></div>
      <div class="evidence-grid"><article class="evidence-card"><div class="evidence-card-top"><span>证据 01 / 可逆交换</span><span>p. 7362</span></div><h3>捕获步骤可以逆转</h3><p>四面体中间体模型用加成与离去解释硫醇和硫酯的可逆交换。该交换生成的硫酯仍能与其他硫醇反应。</p><figure class="paper-figure"><button class="image-button" data-image="assets/scheme-23.png" data-caption="可逆硫醇—硫酯交换及四面体中间体模型。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7362。" aria-label="放大 可逆硫醇交换"><img src="assets/scheme-23.png" width="1667" height="620" alt="可逆硫醇硫酯交换和四面体中间体" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>综述原图 · 点击放大 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#image"></use></svg></figcaption></figure></article>
      <article class="evidence-card"><div class="evidence-card-top"><span>证据 02 / 速率关系</span><span>p. 7363</span></div><h3>硫醇性质改变交换速率</h3><p>模型硫酯与不同硫醇的 Brønsted 曲线出现斜率变化。综述用四面体中间体的稳态模型解释这一变化。</p><figure class="paper-figure"><button class="image-button" data-image="assets/figure-33.png" data-caption="不同硫醇与模型硫酯反应的 Brønsted 图。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7363；原始数据引自综述参考文献 132（Hupe 与 Jencks，J. Am. Chem. Soc. 1977）。" aria-label="放大 硫醇交换的速率关系"><img src="assets/figure-33.png" width="833" height="1127" alt="模型硫酯和不同硫醇反应的 Brønsted 速率关系图" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>综述原图 · 点击放大 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#image"></use></svg></figcaption></figure></article>
      <article class="evidence-card"><div class="evidence-card-top"><span>证据 03 / 亲核催化</span><span>p. 7364</span></div><h3>交换网络能提供更活泼的供体</h3><p>亲核催化剂通过硫酯交换改变酰基供体的结构。置换所得的硫酯若更易被进攻，半胱氨酸捕获就会加快。</p><figure class="paper-figure"><button class="image-button" data-image="assets/figure-35.png" data-caption="天然化学连接中的亲核催化。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7364。" aria-label="放大 天然化学连接的催化循环"><img src="assets/figure-35.png" width="1375" height="626" alt="亲核催化、捕获和重排的示意" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>综述原图 · 点击放大 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#image"></use></svg></figcaption></figure></article></div>
      ${evidenceReadingHtml}
      <div class="evidence-conclusion"><span>机理收束</span><p>可逆硫醇交换将两段肽连成硫酯中间体。该中间体的分子内酰基迁移产生更稳定的天然酰胺键。</p><button class="text-link" data-image="assets/scheme-37.png" data-caption="中间硫酯经分子内酰基迁移形成肽键。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7373。" type="button">查看酰基迁移原图 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></button></div>
      <div class="section-citation">机理证据图源 Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443，第 7362–7364 页和第 7373 页。速率曲线的原始数据见 Hupe 与 Jencks，<i>J. Am. Chem. Soc.</i> <b>1977</b>, <i>99</i>, 451–464。</div>
    </section>

    ${histoneCaseHtml}

    <section id="applications" class="content-section applications-section" data-nav="applications"><div class="section-heading"><div><h2>合成能做什么，路线怎么选</h2></div><p class="section-intro">样品的结构、功能和用量决定制备路线。化学合成适合精确控制修饰位置、糖型或构型，半合成和重组表达可按目标结构与样品量评估。</p></div>
      <div class="application-layout"><div class="application-list"><article><span>01</span><div><h3>位点特异的蛋白修饰</h3><p>在指定肽段引入修饰，连接所得全长链便带有位点明确的标记或翻译后修饰。比较同序列的修饰样品与未修饰对照，可评估该位点修饰的作用。</p></div></article><article><span>02</span><div><h3>非天然构型与蛋白偶联</h3><p>片段的手性和偶联位点可按研究目标设计。镜像蛋白可用于考察手性识别，定点偶联可用于比较脂质或寡核苷酸对样品性质的影响。</p></div></article><article><span>03</span><div><h3>多片段逐次组装</h3><p>潜伏硫酯使片段在当前连接步骤中保留一个未活化的接点。连接产物纯化后，该接点可被活化，用于组装另一个片段。</p></div></article></div><div class="application-figures"><figure class="paper-figure"><button class="image-button" data-image="assets/figure-03.png" data-caption="NCL 与扩展方法的合成用途。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7332。" aria-label="放大 合成应用范围"><img src="assets/figure-03.png" width="1375" height="980" alt="蛋白修饰、非天然结构、偶联和材料用途" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>合成应用范围</figcaption></figure><figure class="paper-figure"><button class="image-button" data-image="assets/scheme-05.png" data-caption="潜伏硫酯用于多片段蛋白质合成。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7346。" aria-label="放大 多片段组装"><img src="assets/scheme-05.png" width="750" height="1013" alt="潜伏硫酯经连接、纯化和激活实现多片段组装" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>多片段组装</figcaption></figure></div></div>
      ${methodChoiceHtml}
      ${epoCaseHtml}
      <div class="section-citation">应用分类和原图见 <a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443</a>，第 7332、7346 页。</div>
    </section>

    <section id="references" class="content-section references-section" data-nav="references"><div class="section-heading"><div><h2>文献与阅读说明</h2></div><p class="section-intro">历史与机理配图来自综述。H1.2 的合成路线和功能数据来自 2021 年的原始论文。各章节均附文献出处。</p></div><ol class="reference-list"><li><span>综述与机理原图</span><p>Agouridas, V.; El Mahdi, O.; Diemer, V.; Cargoët, M.; Monbaliu, J.-C. M.; Melnyk, O. Native Chemical Ligation and Extended Methods: Mechanisms, Catalysis, Scope, and Limitations. <i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443. <a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">DOI: 10.1021/acs.chemrev.8b00712 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#link"></use></svg></a></p></li><li><span>早期水相硫酯研究</span><p>Wieland, T.; Bokelmann, E.; Bauer, L.; Lang, H. U.; Lau, H. Über Peptidsynthesen. 8. Mitteilung. <i>Liebigs Ann. Chem.</i> <b>1953</b>, <i>583</i>, 129–148.（综述参考文献 24）</p></li><li><span>天然化学连接的建立</span><p>Dawson, P. E.; Muir, T. W.; Clark-Lewis, I.; Kent, S. B. H. Synthesis of Proteins by Native Chemical Ligation. <i>Science</i> <b>1994</b>, <i>266</i>, 776–779.（综述参考文献 8）</p></li><li><span>硫醇交换动力学数据</span><p>Hupe, D. J.; Jencks, W. P. Nonlinear Structure-Reactivity Correlations. Acyl Transfer between Sulfur and Oxygen Nucleophiles. <i>J. Am. Chem. Soc.</i> <b>1977</b>, <i>99</i>, 451–464.（综述参考文献 132）</p></li>${additionalReferencesHtml}</ol><p class="reading-note">原始论文报告特定条件下的实验结果。综述以模型反应解释肽段连接机理，适用性需要由肽段实验检验。历史统计采用综述所覆盖的年份。近期节点引用独立研究。</p></section>
    ${furtherReadingHtml}
  </main>

  <footer class="site-footer"><div><span class="brand-mark">NCL</span><p>蛋白质化学合成：历史与机理<br><small>基于 Agouridas 等，<i>Chem. Rev.</i> 2019 与所引原始研究</small></p></div><a href="#top">回到顶部 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#panel-top"></use></svg></a></footer>

  <dialog id="image-dialog" class="image-dialog" aria-label="文献原图放大视图"><div class="dialog-top"><div><p id="dialog-caption"></p><p id="image-copy-status" role="status" hidden></p></div><div class="dialog-image-actions"><button id="image-copy" type="button">复制图片</button><button id="image-close" type="button" aria-label="关闭图片"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#close"></use></svg></button></div></div><div class="dialog-image-wrap"><img id="dialog-image" alt=""></div><p id="dialog-cite" class="dialog-cite"></p></dialog>
  <dialog id="search-dialog" class="search-dialog" aria-label="网站文字搜索"><div class="search-header"><label for="site-search">搜索网站内容</label><button id="search-close" type="button" aria-label="关闭搜索"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#close"></use></svg></button></div><div class="search-field"><span aria-hidden="true"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#search"></use></svg></span><input id="site-search" type="search" autocomplete="off" placeholder="试试 H1.2、硫酯、2026"></div><p class="search-hint">可搜索肽段制备、历史、机理、合成案例与文献。按 Enter 跳转。</p><div id="search-results" class="search-results" aria-live="polite"></div></dialog>
`;

function SiteIcon({ name }: { name: string }) { return <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><use href={`./icons.svg#${name}`} /></svg>; }

const full = import.meta.env.MODE === "worker";
const assetBase = import.meta.env.VITE_FIGURE_BASE || "https://chemical-protein-synthesis.arcacdx49.chatgpt.site/assets/";
const content = bodyHtml
  .replace(/\/assets\/(timeline-[\w-]+\.svg)/g, "./diagrams/$1")
  .replace(/(src|data-image)="\/?assets\//g, (_, attr) => attr + '="' + assetBase);

export default function Home() {
  return <>
    <div>{renderGlassPage(content)}</div>
    {!full ? <Button id="qa-open" className="qa-launch site-button" variant="filled" size="lg"
      aria-label="在完整版网站使用求索（新窗口）" onClick={() => window.open("https://chemical-protein-synthesis.arcacdx49.chatgpt.site/" + location.hash, "_blank", "noopener,noreferrer")}>
      求索 <SiteIcon name="sparkles" />
    </Button> : <>
    <Button id="qa-open" className="qa-launch site-button" variant="filled" size="lg" aria-haspopup="dialog" aria-controls="qa-drawer">
      求索 <SiteIcon name="sparkles" />
    </Button>
    <div id="qa-backdrop" className="qa-backdrop" hidden></div>
    <aside id="qa-drawer" className="qa-drawer" role="dialog" aria-labelledby="qa-title" hidden>
      <Glass className="qa-drawer-material" aria-hidden="true" />
      <header className="qa-head">
        <h2 id="qa-title">求索</h2>
        <div className="qa-head-actions">
          <Button id="qa-new" className="site-button" size="md">新对话</Button>
          <Button id="qa-close" className="site-button" size="md" aria-label="关闭求索" icon={<SiteIcon name="close" />} />
        </div>
      </header>
      <p className="qa-scope">依据站内资料回答问题，并给出相关章节的链接。额外背景标为「延伸说明」。</p>
      <div className="qa-toolbar"><SiteSegments id="qa-selection" label="求索视图" initial="current" items={[
        { value: "current", label: "当前问答" },
        { value: "history", label: "历史记录" },
      ]} /></div>
      <div id="qa-current" className="qa-pane">
        <ScrollArea id="qa-messages" className="qa-messages" aria-live="polite" bar={18} foot={12}>
          <div className="qa-welcome">可以问肽段如何制备、NCL 在哪里成键，或怎样确认 H1.2 已经合成。</div>
        </ScrollArea>
        <form id="qa-form" className="qa-form">
          <label htmlFor="qa-question">你的问题</label>
          <Glass className="qa-question-material"><textarea id="qa-question" maxLength={500} rows={3} placeholder="肽段的 C 端硫酯怎么做出来？"></textarea></Glass>
          <input id="qa-file" type="file" accept=".png,.jpg,.jpeg,.webp,.gif,.pdf,.txt" hidden />
          <div id="qa-attachment" className="qa-attachment" hidden>
            <img id="qa-file-preview" alt="" hidden /><SiteIcon name="paperclip" /><span id="qa-file-name" aria-live="polite"></span>
            <Button id="qa-remove-file" className="site-button" size="sm" aria-label="移除附件" icon={<SiteIcon name="close" />} />
          </div>
          <div className="qa-form-actions">
            <Button id="qa-add-file" className="site-button" aria-describedby="qa-file-hint" icon={<SiteIcon name="paperclip" />}>上传文件或图片</Button>
            <SubmitQuestion id="qa-submit" className="site-button" type="submit" variant="filled"
              icon={<SendHorizontal strokeWidth={1.7} aria-hidden="true" focusable="false" />}>提问</SubmitQuestion>
          </div>
          <p id="qa-file-hint" className="qa-file-hint">图片、PDF 或 TXT，单个附件最多 8 MB。提问时，问答服务会处理图片或提取的文字。</p>
          <p id="qa-file-error" className="qa-file-error" role="alert" hidden></p>
        </form>
      </div>
      <div id="qa-history" className="qa-pane" hidden>
        <div className="qa-history-head"><span>已保存的问答</span><Button id="qa-clear" className="site-button" size="sm" destructive>清空记录</Button></div>
        <ScrollArea id="qa-history-list" className="qa-history-list" aria-live="polite" bar={18} />
      </div>
    </aside>
    <ClearHistoryDialog />
    </>}
    <GeneratedGlassActions />
  </>;
}
