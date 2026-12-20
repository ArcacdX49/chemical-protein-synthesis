export const peptidePreparationHtml = `
<section id="peptide-preparation" class="content-section peptide-section" data-nav="peptide-preparation">
  <div class="section-heading">
    <h2>氨基酸怎样做成肽段？</h2>
    <p class="section-intro">固相肽合成（SPPS）让氨基酸按指定顺序成键。树脂固定肽链的一端，保护基控制每轮参与反应的部位，连接臂影响切离后的 C 端形式。</p>
  </div>
  <div class="peptide-grid">
    <article class="reading-panel peptide-cycle-detail" id="peptide-cycle">
      <h3>树脂留住肽链，链端逐轮延长</h3>
      <dl class="peptide-explainer">
        <div><dt>固定起始残基</dt><dd>目标序列的 C 端残基通过连接臂固定在树脂上。试剂可以进入溶胀的树脂，溶液流走时肽链仍留在固相。</dd></div>
        <div><dt>控制参与反应的氨基</dt><dd>Fmoc 是 N 端氨基的临时保护基。每轮解除链端的 Fmoc，保留兼容的侧链保护，使成键集中在链端。</dd></div>
        <div><dt>用活化羧基形成肽键</dt><dd>待接氨基酸的羧基被活化，与生长链的游离氨基形成肽键。新残基带来受保护的新 N 端，链的长度增加一位。</dd></div>
        <div><dt>靠洗涤带走游离试剂</dt><dd>脱保护和偶联后均可洗涤。序列组装完成时，切离使肽从树脂进入溶液。</dd></div>
      </dl>
      <p class="source-line">方法依据 <a href="https://doi.org/10.1385/MB:33:3:239" target="_blank" rel="noopener noreferrer">Amblard 等，<i>Mol. Biotechnol.</i> <b>2006</b>, <i>33</i>, 239–254</a> · <a href="https://doi.org/10.1021/cr800323s" target="_blank" rel="noopener noreferrer">氨基酸保护基</a> · <a href="https://doi.org/10.1021/cr100048w" target="_blank" rel="noopener noreferrer">肽键偶联</a></p>
    </article>
    <article class="reading-panel peptide-ends" id="peptide-termini">
      <h3>端基按肽段的用途设计</h3>
      <dl class="peptide-explainer">
        <div><dt>肽酸或肽酰胺</dt><dd>连接臂的选择影响释放产物的 C 端形式。制备游离羧酸与制备酰胺通常采用不同的连接臂。</dd></div>
        <div><dt>NCL 的供体肽段</dt><dd>常规 Fmoc 脱保护与直接携带 C 端硫酯存在兼容性问题。可以在制备阶段保留肽酰肼等前体，按路线需要把前体转成肽硫酯。</dd></div>
        <div><dt>NCL 的受体肽段</dt><dd>固相合成可把半胱氨酸安排在接点所需的 N 端。参与连接时，它的侧链巯基和 N 端氨基都需要可用。</dd></div>
      </dl>
      <p class="source-line">端基策略见 <a href="https://doi.org/10.1002/psc.2836" target="_blank" rel="noopener noreferrer">Behrendt 等，<i>J. Pept. Sci.</i> <b>2016</b>, <i>22</i>, 4–27</a></p>
      <a class="text-link peptide-case-link" href="#h12-fragments">查看 H1.2 案例的肽段端基</a>
    </article>
  </div>
  <article class="reading-panel peptide-quality" id="peptide-quality">
    <div><h3>切离得到粗肽，纯化与鉴定决定能否用于组装</h3><p>长链或某些序列会在树脂上聚集，导致偶联不完全。已经连在树脂上的缺失肽可能与目标肽一同释放。</p></div>
    <div><h4>分离混合物，核对分子质量</h4><p>制备型反相色谱分离目标肽与杂质。分析色谱评估样品组成，质谱核对分子质量。目标肽段的身份与纯度符合要求，才适合用于后续连接。</p></div>
    <p class="source-line">难合成序列与纯化 <a href="https://doi.org/10.1002/anie.202509939" target="_blank" rel="noopener noreferrer">Paravizzini 等，<i>Angew. Chem. Int. Ed.</i> <b>2025</b>, <i>64</i>, e202509939</a> · <a href="https://doi.org/10.1039/D1GC04387K" target="_blank" rel="noopener noreferrer">Ferrazzano 等，<i>Green Chem.</i> <b>2022</b>, <i>24</i>, 975–1020</a></p>
  </article>
  <div class="section-citation">Fmoc 方法的早期综述 <a href="https://doi.org/10.1111/j.1399-3011.1990.tb00939.x" target="_blank" rel="noopener noreferrer">Fields 与 Noble，<i>Int. J. Pept. Protein Res.</i> <b>1990</b>, <i>35</i>, 161–214</a>。</div>
</section>`;
