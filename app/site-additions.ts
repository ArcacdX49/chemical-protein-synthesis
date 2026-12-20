export const sppsHistoryHtml = `
<article class="timeline-item" id="year-1963">
  <div class="timeline-date"><strong>1963</strong><small>制备肽段</small><span class="timeline-dot" aria-hidden="true"></span></div>
  <div class="timeline-body">

    <h3>固相肽合成用重复循环延长肽链</h3>
    <p>Merrifield 在不溶性树脂上逐个接入氨基酸。固定在树脂上的链可以经洗涤保留，重复操作即可增长。1963 年的论文用四肽验证了这一路线。</p>
    <div class="evidence-note"><b>这项发明解决了片段的制备问题。</b>研究者可以独立制备短肽，并利用片段连接方法组装更长的蛋白质链。<a href="#peptide-preparation">查看肽段制备原理</a>。</div>
    <p class="source-line"><span>原始研究</span><a href="https://doi.org/10.1021/ja00897a025" target="_blank" rel="noopener noreferrer">Merrifield, J. Am. Chem. Soc. 1963, 85, 2149–2154.</a></p>
  </div>
  <figure class="paper-figure spps-cycle" aria-labelledby="spps-cycle-title">
    <h4 id="spps-cycle-title">一条肽怎样在树脂上长出来</h4>
    <ul class="spps-legend" aria-label="图例">
      <li><i class="spps-resin" aria-hidden="true"></i>树脂</li>
      <li><i class="spps-residue" aria-hidden="true"></i>已接入的残基</li>
      <li><i class="spps-residue spps-added" aria-hidden="true"></i>新残基</li>
      <li><i class="spps-cap" aria-hidden="true"></i>链端保护基</li>
      <li><i class="spps-free" aria-hidden="true"></i>游离氨基</li>
    </ul>
    <ol class="spps-states">
      <li>
        <span class="spps-track" aria-hidden="true"><i class="spps-resin"></i><i class="spps-link"></i><i class="spps-residue"></i><i class="spps-cap"></i></span>
        <div><strong>固定起始残基</strong><span>C 端连在树脂上，N 端带保护基。</span></div>
      </li>
      <li>
        <span class="spps-track" aria-hidden="true"><i class="spps-resin"></i><i class="spps-link"></i><i class="spps-residue"></i><i class="spps-free"></i></span>
        <div><strong>脱保护，露出氨基</strong><span>去掉链端保护基，打开一个可成键位点。</span></div>
      </li>
      <li>
        <span class="spps-track" aria-hidden="true"><i class="spps-resin"></i><i class="spps-link"></i><i class="spps-residue"></i><i class="spps-bond"></i><i class="spps-residue spps-added"></i><i class="spps-cap"></i></span>
        <div><strong>偶联，增加一个残基</strong><span>新肽键接入下一个氨基酸。新 N 端仍带保护基。</span></div>
      </li>
      <li>
        <span class="spps-track" aria-hidden="true"><i class="spps-resin"></i><i class="spps-link"></i><i class="spps-residue"></i><i class="spps-bond"></i><i class="spps-residue spps-added"></i><i class="spps-cap"></i><i class="spps-solute"></i></span>
        <div><strong>洗涤，移走游离试剂</strong><span>液体带走多余试剂，肽链留在树脂上。</span></div>
      </li>
      <li class="spps-release">
        <span class="spps-track" aria-hidden="true"><i class="spps-resin"></i><i class="spps-gap"></i><i class="spps-residue"></i><i class="spps-bond"></i><i class="spps-residue"></i><i class="spps-bond"></i><i class="spps-residue"></i><i class="spps-bond"></i><i class="spps-residue"></i></span>
        <div><strong>达到长度，切离得到粗肽</strong><span>中间三步反复进行。达到目标序列后，切断肽与树脂之间的连接。</span></div>
      </li>
    </ol>
    <figcaption>图示为固相延链通用原理。脱保护后也可洗涤。<a href="https://doi.org/10.3762/bjoc.10.118" target="_blank" rel="noopener noreferrer">示意参考 Mäde 等，<i>Beilstein J. Org. Chem.</i> <b>2014</b>, <i>10</i>, 1197–1212</a>。</figcaption>
  </figure>
</article>`;

export const evidenceReadingHtml = `
<div class="reading-panel" id="evidence-reading">

  <h3>把反应观察和机理解释对应起来</h3>
  <div class="reading-grid">
    <div><h4>路径图给出可检验的预测</h4><p>可逆交换预测硫酯物种会随可用硫醇和反应条件改变。四面体中间体模型可解释这种可逆性。</p></div>
    <div><h4>速率曲线来自模型底物</h4><p>动力学实验比较不同硫醇与模型硫酯的反应速率。曲线斜率的变化可用中间体形成和分解的相对贡献来解释。肽段序列、溶解度和条件也会改变实际速率。</p></div>
    <div><h4>连接产物检验路线是否走通</h4><p>催化循环解释添加剂怎样影响连接。全长产物的身份和功能需要独立的实验检验。<a href="#h12-data">查看 H1.2 的产物证据</a>。</p></div>
  </div>
  <p class="source-line">Johnson 和 Kent 比较了硫醇添加剂对肽段连接的影响。添加剂参与硫酯交换的能力及其作为离去基的能力，共同影响催化效果。<a href="https://doi.org/10.1021/ja058344i" target="_blank" rel="noopener noreferrer">Johnson 和 Kent，<i>J. Am. Chem. Soc.</i> <b>2006</b>, <i>128</i>, 6640–6646.</a></p>
</div>`;

export const methodChoiceHtml = `
<div class="reading-panel route-choice" id="method-choice">

  <h3>目标结构决定制备路线</h3>
  <div class="reading-grid">
    <div><h4>全化学合成</h4><p>当目标需要精确的修饰位置、确定的糖型或非天然构型时，可评估全化学合成。路线可行性取决于片段能否制备、溶解和纯化，以及连接位点与折叠条件是否合适。</p></div>
    <div><h4>半合成</h4><p>当改造集中在一小段、其余部分易于表达时，可以结合化学合成肽段和重组蛋白片段。表达蛋白连接是这种路线的一个例子。</p></div>
    <div><h4>重组表达</h4><p>如果表达体系能提供所需的序列、修饰与功能，可以用产量和纯化难度比较表达方案。产物的结构与活性仍需验证。</p></div>
  </div>
  <div class="evidence-note"><b>切点和收率。</b>经典 NCL 要求后段以 Cys 起始。连接后去硫可把临时 Cys 转回 Ala，须评估其他 Cys 的保留。多段方案还需考虑片段溶解性、各步损失和折叠结果。</div>
  <p class="source-line"><a href="https://pubmed.ncbi.nlm.nih.gov/11456564/" target="_blank" rel="noopener noreferrer">Yan 与 Dawson 的连接后去硫研究</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/9618476/" target="_blank" rel="noopener noreferrer">Muir 等的表达蛋白连接研究</a></p>
</div>`;

export const additionalReferencesHtml = `
<li><span>添加剂与催化</span><p>Johnson, E. C. B.; Kent, S. B. H. Insights into the Mechanism and Catalysis of the Native Chemical Ligation Reaction. <i>J. Am. Chem. Soc.</i> <b>2006</b>, <i>128</i>, 6640–6646. <a href="https://doi.org/10.1021/ja058344i" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>连接位点的反应性</span><p>Hackeng, T. M.; Griffin, J. H.; Dawson, P. E. Protein Synthesis by Native Chemical Ligation: Expanded Scope by Using Straightforward Methodology. <i>Proc. Natl. Acad. Sci. U.S.A.</i> <b>1999</b>, <i>96</i>, 10068–10073. <a href="https://doi.org/10.1073/pnas.96.18.10068" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>肽酰肼供体前体</span><p>Fang, G.-M.; Li, Y.-M.; Shen, F.; Huang, Y.-C.; Li, J.-B.; Lin, Y.; Cui, H.-K.; Liu, L. Protein Chemical Synthesis by Ligation of Peptide Hydrazides. <i>Angew. Chem. Int. Ed.</i> <b>2011</b>, <i>50</i>, 7645–7649. <a href="https://doi.org/10.1002/anie.201100996" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>固相肽合成</span><p>Merrifield, R. B. Solid Phase Peptide Synthesis. I. The Synthesis of a Tetrapeptide. <i>J. Am. Chem. Soc.</i> <b>1963</b>, <i>85</i>, 2149–2154. <a href="https://doi.org/10.1021/ja00897a025" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>H1.2 全化学合成与核小体结合</span><p>Kamo, N.; Kujirai, T.; Kurumizaka, H.; Murakami, H.; Hayashi, G.; Okamoto, A. Organoruthenium-Catalyzed Chemical Protein Synthesis to Elucidate the Functions of Epigenetic Modifications on Heterochromatin Factors. <i>Chem. Sci.</i> <b>2021</b>, <i>12</i>, 5926–5937. <a href="https://doi.org/10.1039/D1SC00731A" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>连接位点扩展</span><p>Yan, L. Z.; Dawson, P. E. Synthesis of Peptides and Proteins without Cysteine Residues by Native Chemical Ligation Combined with Desulfurization. <i>J. Am. Chem. Soc.</i> <b>2001</b>, <i>123</i>, 526–533. <a href="https://pubmed.ncbi.nlm.nih.gov/11456564/" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>表达蛋白连接</span><p>Muir, T. W.; Sondhi, D.; Cole, P. A. Expressed Protein Ligation: A General Method for Protein Engineering. <i>Proc. Natl. Acad. Sci. U.S.A.</i> <b>1998</b>, <i>95</i>, 6705–6710. <a href="https://pubmed.ncbi.nlm.nih.gov/9618476/" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>合成单一糖型 EPO</span><p>Wang, P.; Dong, S.; Shieh, J.-H.; Peguero, E.; Hendrickson, R.; Moore, M. A. S.; Danishefsky, S. J. Erythropoietin Derived by Chemical Synthesis. <i>Science</i> <b>2013</b>, <i>342</i>, 1357–1360. <a href="https://doi.org/10.1126/science.1245095" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>EPO 糖基化与活性比较</span><p>Murakami, M.; Kiuchi, T.; Nishihara, M.; Tezuka, K.; Okamoto, R.; Izumi, M.; Kajihara, Y. Chemical Synthesis of Erythropoietin Glycoforms for Insights into the Relationship between Glycosylation Pattern and Bioactivity. <i>Sci. Adv.</i> <b>2016</b>, <i>2</i>, e1500678. <a href="https://doi.org/10.1126/sciadv.1500678" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>`;
