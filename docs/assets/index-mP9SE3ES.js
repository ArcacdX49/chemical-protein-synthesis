import{a as e,c as t,d as n,i as r,l as i,n as a,o,r as s,s as c,t as ee,u as l}from"./framework-DrM411mB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=l(),d=i(),f=n(),p=t(),m=a,h=s,g=r;function _(e,t,n){let[r,i]=(0,f.useState)(n);return(0,f.useEffect)(()=>{let r=e.current;if(!r)return;let a=()=>i(r.getAttribute(t)??n),o=new MutationObserver(a);return o.observe(r,{attributes:!0,attributeFilter:[t]}),a(),()=>o.disconnect()},[e,t,n]),r}function v({items:e,label:t}){let n=(0,f.useRef)(null),r=_(n,`data-chapter`,``);function i(e){e!==r&&n.current?.dispatchEvent(new CustomEvent(`site:chapter-select`,{bubbles:!0,detail:e}))}return(0,p.jsxs)(`nav`,{id:`site-nav`,className:`top-nav`,ref:n,"aria-label":t,children:[(0,p.jsx)(o,{className:`site-chapters`,"aria-label":t,items:e,value:r||null,onValueChange:i}),(0,p.jsx)(c,{className:`site-mobile-chapters`,"aria-label":t,items:[e]})]})}function y({id:t,label:n,initial:r,items:i}){let a=(0,f.useRef)(null);return(0,p.jsx)(e,{ref:a,id:t,className:`site-segments`,"aria-label":n,size:`lg`,items:i,value:_(a,`data-selection`,r),onValueChange:e=>a.current?.dispatchEvent(new CustomEvent(`site:segment-select`,{detail:e}))})}function b(){let[e,t]=(0,f.useState)([]);return(0,f.useEffect)(()=>{function e(e){let n=e.target;n.glassActions&&t(e=>[...e.filter(e=>e.isConnected&&e!==n),n])}document.addEventListener(`site:glass-actions`,e);let n=new MutationObserver(()=>{t(e=>e.every(e=>e.isConnected)?e:e.filter(e=>e.isConnected))});for(let e of[`search-results`,`qa-messages`,`qa-history-list`]){let t=document.getElementById(e);t&&n.observe(t,{childList:!0,subtree:!0})}return()=>{document.removeEventListener(`site:glass-actions`,e),n.disconnect()}},[]),e.map(e=>(0,u.createPortal)(e.glassActions?.map((e,t)=>(0,p.jsx)(a,{type:`button`,size:e.eyebrow?`lg`:`sm`,destructive:e.destructive,className:e.featured?`is-selected`:void 0,onClick:e.onSelect,icon:e.icon?(0,p.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,"aria-hidden":`true`,children:(0,p.jsx)(`use`,{href:`./icons.svg#bookmark`})}):void 0,children:e.eyebrow?(0,p.jsxs)(`span`,{className:`search-result-copy`,children:[(0,p.jsx)(`small`,{children:e.eyebrow}),(0,p.jsx)(`strong`,{children:e.label}),(0,p.jsx)(`span`,{children:e.summary})]}):e.label},t)),e,e.dataset.glassActions))}var x={class:`className`,for:`htmlFor`,tabindex:`tabIndex`,autocomplete:`autoComplete`,fetchpriority:`fetchPriority`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`},S=new Set([`hidden`,`disabled`,`open`,`required`,`multiple`]);function C(e){return e!==null&&`tagName`in e}function w(e){return e.childNodes.map(e=>C(e)?w(e):`value`in e?e.value:``).join(``).trim()}function T(e){return Object.fromEntries(e.map(({name:e,value:t})=>[x[e]??e,e===`style`?Object.fromEntries(t.split(`;`).filter(Boolean).map(e=>{let t=e.indexOf(`:`);return[e.slice(0,t).trim(),e.slice(t+1).trim()]})):S.has(e)?!0:t]))}function E(e){return e.map((e,t)=>C(e)?te(e,t):`value`in e?e.value:null)}function te(e,t){let{tagName:n,attrs:r}=e,i=Object.fromEntries(r.map(({name:e,value:t})=>[e,t])),a=(i.class??``).split(/\s+/),o=e=>a.includes(e),s=()=>E(e.childNodes),c=()=>T(r);if(i.id===`site-nav`)return(0,p.jsx)(v,{label:i[`aria-label`],items:e.childNodes.filter(C).map(e=>{let t=e.attrs.find(e=>e.name===`href`)?.value??`#top`;return{href:t,value:t.slice(1),label:w(e)}})},t);if(o(`stepper`))return(0,p.jsx)(`div`,{className:`stepper`,children:(0,p.jsx)(y,{id:`mechanism-selection`,label:i[`aria-label`],initial:`donor`,items:e.childNodes.filter(C).map(e=>({value:e.attrs.find(e=>e.name===`data-step`)?.value??``,label:E(e.childNodes)}))})},t);if(n===`header`&&o(`site-header`))return(0,p.jsxs)(`header`,{className:`site-header`,children:[(0,p.jsx)(h,{className:`site-header-material`,"aria-hidden":`true`}),s()]},t);if(n===`dialog`)return(0,p.jsxs)(`dialog`,{...c(),children:[(0,p.jsx)(h,{className:`site-dialog-material`,"aria-hidden":`true`}),(0,p.jsx)(`div`,{className:`site-dialog-content`,children:s()})]},t);if(o(`search-field`)||i.id===`literature-query`){let r=n===`input`?e:e.childNodes.filter(C).find(e=>e.tagName===`input`);if(r){let{id:e,placeholder:n,autocomplete:i}=Object.fromEntries(r.attrs.map(e=>[e.name,e.value]));return(0,p.jsx)(`div`,{className:o(`search-field`)?`site-search-field`:`site-library-field`,children:(0,p.jsx)(g,{id:e,placeholder:n,autoComplete:i,clearable:!1,size:`lg`})},t)}}if(n===`button`&&!o(`image-button`))return(0,p.jsx)(m,{...c(),type:i.type===`submit`?`submit`:`button`,size:o(`term-trigger`)?`sm`:`lg`,className:[i.class,`site-button`].filter(Boolean).join(` `),children:s()},t);if(n===`button`&&o(`image-button`))return(0,p.jsx)(`button`,{...c(),type:`button`,children:s()},t);if(o(`image-zoom-hint`))return(0,p.jsx)(`span`,{className:`image-zoom-hint`,"aria-hidden":`true`,children:(0,p.jsx)(`span`,{className:`lg-glass site-zoom-material`,children:s()})},t);if(n===`summary`)return(0,p.jsx)(`summary`,{...c(),children:(0,p.jsxs)(h,{className:`site-summary-material`,interactive:!0,children:[s(),(0,p.jsx)(`svg`,{className:`icon`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,p.jsx)(`path`,{d:`M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 12h8M12 8v8`})})]})},t);if(o(`term-tooltip`))return(0,p.jsx)(`span`,{...c(),className:`term-tooltip lg-glass site-tooltip-material`,children:s()},t);if(n===`a`){let n=e.parentNode,r=C(n)?n.attrs.find(e=>e.name===`class`)?.value??``:``,i=C(n)&&C(n.parentNode)?n.parentNode.parentNode:null,a=C(i)&&i.attrs.some(e=>e.name===`class`&&e.value.includes(`synthesis-map`));if([`brand`,`button`,`literature-link`,`scroll-cue`].some(o)||/\b(?:site-footer|timeline-nav)\b/.test(r)||a)return(0,p.jsx)(`a`,{...c(),"data-glass-link":``,children:(0,p.jsx)(h,{className:`site-link-material`,interactive:!0,tint:o(`button-primary`)?`var(--accent-hover)`:void 0,children:s()})},t)}return(0,f.createElement)(n,{key:t,...c()},...s())}function ne(e){return E(ee(e).childNodes)}var re=`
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
</article>`,ie=`
<div class="reading-panel" id="evidence-reading">

  <h3>把反应观察和机理解释对应起来</h3>
  <div class="reading-grid">
    <div><h4>路径图给出可检验的预测</h4><p>可逆交换预测硫酯物种会随可用硫醇和反应条件改变。四面体中间体模型可解释这种可逆性。</p></div>
    <div><h4>速率曲线来自模型底物</h4><p>动力学实验比较不同硫醇与模型硫酯的反应速率。曲线斜率的变化可用中间体形成和分解的相对贡献来解释。肽段序列、溶解度和条件也会改变实际速率。</p></div>
    <div><h4>连接产物检验路线是否走通</h4><p>催化循环解释添加剂怎样影响连接。全长产物的身份和功能需要独立的实验检验。<a href="#h12-data">查看 H1.2 的产物证据</a>。</p></div>
  </div>
  <p class="source-line">Johnson 和 Kent 比较了硫醇添加剂对肽段连接的影响。添加剂参与硫酯交换的能力及其作为离去基的能力，共同影响催化效果。<a href="https://doi.org/10.1021/ja058344i" target="_blank" rel="noopener noreferrer">Johnson 和 Kent，<i>J. Am. Chem. Soc.</i> <b>2006</b>, <i>128</i>, 6640–6646.</a></p>
</div>`,ae=`
<div class="reading-panel route-choice" id="method-choice">

  <h3>目标结构决定制备路线</h3>
  <div class="reading-grid">
    <div><h4>全化学合成</h4><p>当目标需要精确的修饰位置、确定的糖型或非天然构型时，可评估全化学合成。路线可行性取决于片段能否制备、溶解和纯化，以及连接位点与折叠条件是否合适。</p></div>
    <div><h4>半合成</h4><p>当改造集中在一小段、其余部分易于表达时，可以结合化学合成肽段和重组蛋白片段。表达蛋白连接是这种路线的一个例子。</p></div>
    <div><h4>重组表达</h4><p>如果表达体系能提供所需的序列、修饰与功能，可以用产量和纯化难度比较表达方案。产物的结构与活性仍需验证。</p></div>
  </div>
  <div class="evidence-note"><b>切点和收率。</b>经典 NCL 要求后段以 Cys 起始。连接后去硫可把临时 Cys 转回 Ala，须评估其他 Cys 的保留。多段方案还需考虑片段溶解性、各步损失和折叠结果。</div>
  <p class="source-line"><a href="https://pubmed.ncbi.nlm.nih.gov/11456564/" target="_blank" rel="noopener noreferrer">Yan 与 Dawson 的连接后去硫研究</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/9618476/" target="_blank" rel="noopener noreferrer">Muir 等的表达蛋白连接研究</a></p>
</div>`,oe=`
<li><span>添加剂与催化</span><p>Johnson, E. C. B.; Kent, S. B. H. Insights into the Mechanism and Catalysis of the Native Chemical Ligation Reaction. <i>J. Am. Chem. Soc.</i> <b>2006</b>, <i>128</i>, 6640–6646. <a href="https://doi.org/10.1021/ja058344i" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>连接位点的反应性</span><p>Hackeng, T. M.; Griffin, J. H.; Dawson, P. E. Protein Synthesis by Native Chemical Ligation: Expanded Scope by Using Straightforward Methodology. <i>Proc. Natl. Acad. Sci. U.S.A.</i> <b>1999</b>, <i>96</i>, 10068–10073. <a href="https://doi.org/10.1073/pnas.96.18.10068" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>肽酰肼供体前体</span><p>Fang, G.-M.; Li, Y.-M.; Shen, F.; Huang, Y.-C.; Li, J.-B.; Lin, Y.; Cui, H.-K.; Liu, L. Protein Chemical Synthesis by Ligation of Peptide Hydrazides. <i>Angew. Chem. Int. Ed.</i> <b>2011</b>, <i>50</i>, 7645–7649. <a href="https://doi.org/10.1002/anie.201100996" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>固相肽合成</span><p>Merrifield, R. B. Solid Phase Peptide Synthesis. I. The Synthesis of a Tetrapeptide. <i>J. Am. Chem. Soc.</i> <b>1963</b>, <i>85</i>, 2149–2154. <a href="https://doi.org/10.1021/ja00897a025" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>H1.2 全化学合成与核小体结合</span><p>Kamo, N.; Kujirai, T.; Kurumizaka, H.; Murakami, H.; Hayashi, G.; Okamoto, A. Organoruthenium-Catalyzed Chemical Protein Synthesis to Elucidate the Functions of Epigenetic Modifications on Heterochromatin Factors. <i>Chem. Sci.</i> <b>2021</b>, <i>12</i>, 5926–5937. <a href="https://doi.org/10.1039/D1SC00731A" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>连接位点扩展</span><p>Yan, L. Z.; Dawson, P. E. Synthesis of Peptides and Proteins without Cysteine Residues by Native Chemical Ligation Combined with Desulfurization. <i>J. Am. Chem. Soc.</i> <b>2001</b>, <i>123</i>, 526–533. <a href="https://pubmed.ncbi.nlm.nih.gov/11456564/" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>表达蛋白连接</span><p>Muir, T. W.; Sondhi, D.; Cole, P. A. Expressed Protein Ligation: A General Method for Protein Engineering. <i>Proc. Natl. Acad. Sci. U.S.A.</i> <b>1998</b>, <i>95</i>, 6705–6710. <a href="https://pubmed.ncbi.nlm.nih.gov/9618476/" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>合成单一糖型 EPO</span><p>Wang, P.; Dong, S.; Shieh, J.-H.; Peguero, E.; Hendrickson, R.; Moore, M. A. S.; Danishefsky, S. J. Erythropoietin Derived by Chemical Synthesis. <i>Science</i> <b>2013</b>, <i>342</i>, 1357–1360. <a href="https://doi.org/10.1126/science.1245095" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>
<li><span>EPO 糖基化与活性比较</span><p>Murakami, M.; Kiuchi, T.; Nishihara, M.; Tezuka, K.; Okamoto, R.; Izumi, M.; Kajihara, Y. Chemical Synthesis of Erythropoietin Glycoforms for Insights into the Relationship between Glycosylation Pattern and Bioactivity. <i>Sci. Adv.</i> <b>2016</b>, <i>2</i>, e1500678. <a href="https://doi.org/10.1126/sciadv.1500678" target="_blank" rel="noopener noreferrer">原始论文</a></p></li>`,D={reactivity:`反应性与机理`,segments:`肽段与硫酯供体`,assembly:`连接与组装`,applications:`结构与功能应用`,reviews:`专题综述`},O=[{id:`maguire-2020`,topic:`reactivity`,title:`N-Terminal speciation for native chemical ligation`,authors:`Maguire, O. R.; Zhu, J.; Brittain, W. D. G.; Hudson, A. S.; Cobb, S. L.; O’Donoghue, A. C.`,journal:`Chem. Commun.`,year:2020,volume:`56`,locator:`6114–6117`,doi:`10.1039/d0cc01604g`,note:`测定 N 端半胱氨酸的电离状态，解释酸碱条件如何改变反应性物种的比例。`,keywords:[`电离`,`酸碱`,`pH`,`N 端半胱氨酸`]},{id:`sanchez-campillo-2024`,topic:`reactivity`,title:`Kinetic and Mechanistic Studies of Native Chemical Ligation with Phenyl α-Selenoester Peptides`,authors:`Sánchez-Campillo, I.; Blanco-Canosa, J. B.`,journal:`JACS Au`,year:2024,volume:`4`,locator:`4374–4382`,doi:`10.1021/jacsau.4c00705`,note:`用苯基硒酯模型肽的动力学数据检验交换与酰基迁移。读图时应保留硒酯供体这一适用条件。`,keywords:[`动力学`,`速率`,`硒酯`,`酰基迁移`]},{id:`wang-2011`,topic:`reactivity`,title:`Theoretical Analysis of the Detailed Mechanism of Native Chemical Ligation Reactions`,authors:`Wang, C.; Guo, Q.-X.; Fu, Y.`,journal:`Chem. Asian J.`,year:2011,volume:`6`,locator:`1241–1251`,doi:`10.1002/asia.201000760`,note:`以计算模型比较交换和酰基迁移的候选路径与能垒，可供对照实验动力学。`,keywords:[`理论计算`,`能垒`,`酰基迁移`]},{id:`fields-noble-1990`,topic:`segments`,title:`Solid phase peptide synthesis utilizing 9-fluorenylmethoxycarbonyl amino acids`,authors:`Fields, G. B.; Noble, R. L.`,journal:`Int. J. Pept. Protein Res.`,year:1990,volume:`35`,locator:`161–214`,doi:`10.1111/j.1399-3011.1990.tb00939.x`,note:`Fmoc 固相肽合成早期综述。涵盖固相载体、连接臂、侧链保护和溶剂化。`,keywords:[`SPPS`,`Fmoc`,`树脂`,`连接臂`,`固相肽合成`]},{id:`behrendt-2016`,topic:`segments`,title:`Advances in Fmoc solid-phase peptide synthesis`,authors:`Behrendt, R.; White, P.; Offer, J.`,journal:`J. Pept. Sci.`,year:2016,volume:`22`,locator:`4–27`,doi:`10.1002/psc.2836`,note:`综述 Fmoc 合成的副反应、难合成肽与修饰氨基酸。肽硫酯小节比较了组装后制备 C 端硫酯的策略。`,keywords:[`Fmoc`,`肽硫酯`,`肽酰肼`,`硫酯前体`,`副反应`,`肽段制备`]},{id:`isidro-llobet-2009`,topic:`segments`,title:`Amino Acid-Protecting Groups`,authors:`Isidro-Llobet, A.; Álvarez, M.; Albericio, F.`,journal:`Chem. Rev.`,year:2009,volume:`109`,locator:`2455–2504`,doi:`10.1021/cr800323s`,note:`按氨基、羧基、侧链和主链的位置整理保护策略，适合理解为什么能单独解除链端保护。`,keywords:[`保护基`,`正交保护`,`Fmoc`,`侧链`,`氨基酸`]},{id:`el-faham-2011`,topic:`segments`,title:`Peptide Coupling Reagents, More than a Letter Soup`,authors:`El-Faham, A.; Albericio, F.`,journal:`Chem. Rev.`,year:2011,volume:`111`,locator:`6557–6602`,doi:`10.1021/cr100048w`,note:`比较羧基活化和偶联方法，并解释偶联过程中可能发生的构型变化。`,keywords:[`偶联试剂`,`羧基活化`,`肽键`,`成键`,`差向异构`]},{id:`paravizzini-2025`,topic:`segments`,title:`Backbone Protecting Groups for Enhanced Peptide and Protein Synthesis`,authors:`Paravizzini, S. J.; Haugaard-Kedström, L. M.; Hutton, C. A.; Karas, J. A.`,journal:`Angew. Chem. Int. Ed.`,year:2025,volume:`64`,locator:`e202509939`,doi:`10.1002/anie.202509939`,note:`解释固相上的肽链聚集为何妨碍延链，并比较用临时主链保护改善难合成序列的策略。`,keywords:[`主链保护`,`聚集`,`假脯氨酸`,`难合成肽段`,`SPPS`]},{id:`ferrazzano-2022`,topic:`segments`,title:`Sustainability in peptide chemistry: current synthesis and purification technologies and future challenges`,authors:`Ferrazzano, L.; Catani, M.; Cavazzini, A.; Martelli, G.; Corbisiero, D.; Cantelmi, P.; Fantoni, T.; Mattellone, A.; De Luca, C.; Felletti, S.; Cabri, W.; Tolomelli, A.`,journal:`Green Chem.`,year:2022,volume:`24`,locator:`975–1020`,doi:`10.1039/D1GC04387K`,note:`比较固相、液相和化学酶法制备，以及制备色谱中的纯度与回收量取舍。`,keywords:[`制备纯化`,`色谱`,`粗肽`,`回收率`,`固相`,`液相`]},{id:`ingenito-1999`,topic:`segments`,title:`Solid Phase Synthesis of Peptide C-Terminal Thioesters by Fmoc/t-Bu Chemistry`,authors:`Ingenito, R.; Bianchi, E.; Fattori, D.; Pessi, A.`,journal:`J. Am. Chem. Soc.`,year:1999,volume:`121`,locator:`11369–11374`,doi:`10.1021/ja992668n`,note:`展示可与 Fmoc 固相肽合成衔接的 C 端硫酯制备方法。`,keywords:[`Fmoc`,`固相`,`C端硫酯`,`供体`]},{id:`hou-2011`,topic:`segments`,title:`Peptidyl N,N-Bis(2-mercaptoethyl)-amides as Thioester Precursors for Native Chemical Ligation`,authors:`Hou, W.; Zhang, X.; Li, F.; Liu, C.-F.`,journal:`Org. Lett.`,year:2011,volume:`13`,locator:`386–389`,doi:`10.1021/ol102735k`,note:`用肽酰胺型前体提供连接所需的硫酯，可与直接制备硫酯的方法对照。`,keywords:[`硫酯前体`,`肽酰胺`,`供体`,`双巯基乙基`]},{id:`elashal-2017`,topic:`segments`,title:`Serine promoted synthesis of peptide thioester-precursor on solid support for native chemical ligation`,authors:`Elashal, H. E.; Sim, Y. E.; Raj, M.`,journal:`Chem. Sci.`,year:2017,volume:`8`,locator:`117–123`,doi:`10.1039/c6sc02162j`,note:`用丝氨酸辅助构建固相硫酯前体，并考察前体制备的序列适用性。`,keywords:[`丝氨酸`,`硫酯前体`,`固相`,`肽段制备`]},{id:`canne-1996`,topic:`assembly`,title:`Extending the Applicability of Native Chemical Ligation`,authors:`Canne, L. E.; Bark, S. J.; Kent, S. B. H.`,journal:`J. Am. Chem. Soc.`,year:1996,volume:`118`,locator:`5891–5896`,doi:`10.1021/ja960398s`,note:`以可拆卸的连接辅助基研究非半胱氨酸连接位点。`,keywords:[`连接辅助基`,`非半胱氨酸`,`接点`]},{id:`bang-2004`,topic:`assembly`,title:`A One-Pot Total Synthesis of Crambin`,authors:`Bang, D.; Kent, S. B. H.`,journal:`Angew. Chem. Int. Ed.`,year:2004,volume:`43`,locator:`2534–2538`,doi:`10.1002/anie.200353540`,note:`以植物蛋白 Crambin 展示多段肽在同一体系中的组装。`,keywords:[`Crambin`,`一锅法`,`多片段`]},{id:`bang-2006`,topic:`assembly`,title:`Kinetically Controlled Ligation for the Convergent Chemical Synthesis of Proteins`,authors:`Bang, D.; Pentelute, B. L.; Kent, S. B. H.`,journal:`Angew. Chem. Int. Ed.`,year:2006,volume:`45`,locator:`3985–3988`,doi:`10.1002/anie.200600702`,note:`利用供体反应性的差异控制连接顺序，以 Crambin 验证汇聚组装。`,keywords:[`Crambin`,`汇聚组装`,`动力学控制`,`多片段`]},{id:`ollivier-2012`,topic:`assembly`,title:`A One-Pot Three-Segment Ligation Strategy for Protein Chemical Synthesis`,authors:`Ollivier, N.; Vicogne, J.; Vallin, A.; Drobecq, H.; Desmet, R.; El Mahdi, O.; Leclercq, B.; Goormachtigh, G.; Fafeur, V.; Melnyk, O.`,journal:`Angew. Chem. Int. Ed.`,year:2012,volume:`51`,locator:`209–213`,doi:`10.1002/anie.201105837`,note:`在同一体系中协调两种连接方式，完成三片段组装。`,keywords:[`一锅法`,`三片段`,`多片段`]},{id:`wan-2007`,topic:`assembly`,title:`Free-Radical-Based, Specific Desulfurization of Cysteine: A Powerful Advance in the Synthesis of Polypeptides and Glycopolypeptides`,authors:`Wan, Q.; Danishefsky, S. J.`,journal:`Angew. Chem. Int. Ed.`,year:2007,volume:`46`,locator:`9248–9252`,doi:`10.1002/anie.200704195`,note:`用自由基去硫扩展可选连接位点，并在多肽与糖多肽中验证。`,keywords:[`去硫`,`自由基`,`糖多肽`,`接点`]},{id:`cano-sampaio-2026`,topic:`assembly`,title:`Chemical Ligation of Backbone N-Hydroxylated Peptides`,authors:`Cano-Sampaio, N.; Del Valle, J. R.`,journal:`Chem. Eur. J.`,year:2026,volume:`32`,locator:`e70850`,doi:`10.1002/chem.70850`,note:`利用主链羟肟酸捕获酰基，可与经典 NCL 的硫醇捕获路径对照。`,keywords:[`羟肟酸`,`酰基捕获`,`连接方法`]},{id:`shimko-2011`,topic:`applications`,title:`Preparation of Fully Synthetic Histone H3 Reveals That Acetyl-Lysine 56 Facilitates Protein Binding Within Nucleosomes`,authors:`Shimko, J. C.; North, J. A.; Bruns, A. N.; Poirier, M. G.; Ottesen, J. J.`,journal:`J. Mol. Biol.`,year:2011,volume:`408`,locator:`187–204`,doi:`10.1016/j.jmb.2011.01.003`,note:`用化学合成制备特定位点乙酰化的组蛋白 H3，并以核小体实验检验其作用。`,keywords:[`组蛋白`,`乙酰化`,`核小体`,`修饰`]},{id:`mcginty-2008`,topic:`applications`,title:`Chemically ubiquitylated histone H2B stimulates hDot1L-mediated intranucleosomal methylation`,authors:`McGinty, R. K.; Kim, J.; Chatterjee, C.; Roeder, R. G.; Muir, T. W.`,journal:`Nature`,year:2008,volume:`453`,locator:`812–816`,doi:`10.1038/nature06906`,note:`用化学构建的泛素化组蛋白研究核小体中泛素化与甲基化的联系。`,keywords:[`组蛋白`,`泛素化`,`甲基化`,`核小体`]},{id:`fierz-2011`,topic:`applications`,title:`Histone H2B ubiquitylation disrupts local and higher-order chromatin compaction`,authors:`Fierz, B.; Chatterjee, C.; McGinty, R. K.; Bar-Dagan, M.; Raleigh, D. P.; Muir, T. W.`,journal:`Nat. Chem. Biol.`,year:2011,volume:`7`,locator:`113–119`,doi:`10.1038/nchembio.501`,note:`用位点明确的泛素化组蛋白比较局部与高阶染色质的压实行为。`,keywords:[`组蛋白`,`泛素化`,`染色质`,`压实`]},{id:`kent-2009`,topic:`reviews`,title:`Total chemical synthesis of proteins`,authors:`Kent, S. B. H.`,journal:`Chem. Soc. Rev.`,year:2009,volume:`38`,locator:`338–351`,doi:`10.1039/b700141j`,note:`综述固相肽段制备、片段组装与蛋白质化学应用之间的关系。`,keywords:[`化学合成综述`,`入门`,`固相`,`组装`]},{id:`kent-2019`,topic:`reviews`,title:`Novel protein science enabled by total chemical synthesis`,authors:`Kent, S. B. H.`,journal:`Protein Sci.`,year:2019,volume:`28`,locator:`313–328`,doi:`10.1002/pro.3533`,note:`综述全化学合成在镜像蛋白、拓扑结构和位点标记研究中的用途。`,keywords:[`化学合成综述`,`镜像蛋白`,`拓扑`,`位点标记`]}];function k(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]??e)}var A=`
<section id="further-reading" class="content-section literature-section" data-nav="further-reading">
  <div class="section-heading">
    <div><p class="eyebrow">07 / FURTHER READING</p><h2>拓展阅读</h2></div>
    <p class="section-intro">各篇文献都附有阅读要点和 DOI，可用于查找反应性数据、肽段制备方法或蛋白质合成案例。</p>
  </div>
  <div class="literature-tools">
    <div class="literature-filters" role="group" aria-label="按研究主题筛选">
      <button type="button" data-literature-filter="all" aria-pressed="true">全部</button>
      ${Object.entries(D).map(([e,t])=>`<button type="button" data-literature-filter="${e}" aria-pressed="false">${t}</button>`).join(``)}
    </div>
    <div class="literature-search"><label for="literature-query">检索拓展文献</label>
      <input id="literature-query" type="search" autocomplete="off" placeholder="输入作者、题名、关键词或 DOI">
    </div>
  </div>
  <p class="literature-count" role="status">共 ${O.length} 篇</p>
  <ol class="literature-list">
    ${O.map(e=>`
    <li id="reading-${e.id}" class="literature-entry" data-topic="${e.topic}" data-search-terms="${k(e.keywords.join(` `))}">
      <span class="literature-tag">${D[e.topic]}</span>
      <h3 lang="en">${k(e.title)}</h3>
      <p class="literature-citation" lang="en">${k(e.authors)} <i>${k(e.journal)}</i> <b>${e.year}</b>, <i>${k(e.volume)}</i>, ${k(e.locator)}.</p>
      <p>${k(e.note)}</p>
      <a class="literature-link" href="https://doi.org/${k(e.doi)}" target="_blank" rel="noopener noreferrer">
        <span>DOI <span lang="en">${k(e.doi)}</span></span>
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="./icons.svg#link"></use></svg>
      </a>
    </li>`).join(``)}
  </ol>
  <p class="literature-empty" hidden>当前筛选条件下没有文献。可更换关键词或选择「全部」。</p>
</section>`,j=`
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
</section>`,M={thioester:[`硫酯`,`羰基碳与硫相连的酰基衍生物。在天然化学连接中，肽硫酯提供用于成键的酰基。`],"acyl-shift":[`酰基迁移`,`酰基在同一中间体内改与另一个原子成键。在这里，酰基由硫转移到氮，形成主链肽键。`],desulfurization:[`去硫`,`移除侧链上的硫。此处把用于连接的临时半胱氨酸恢复为目标序列中的丙氨酸。`],emsa:[`EMSA`,`电泳迁移率变动实验。结合形成复合物后，条带的迁移位置会改变，可据此比较结合情况。`],cd:[`圆二色谱`,`测量样品对左、右圆偏振光的吸收差异。远紫外区的谱形可用来比较蛋白质的二级结构。`]};function N(e){let[t,n]=M[e];return`<button type="button" class="term-trigger" aria-describedby="term-${e}">${t}</button><span id="term-${e}" class="term-tooltip" role="tooltip" hidden>${n}</span>`}function P(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]??e)}function F({asset:e,width:t,height:n,alt:r,guide:i}){let a=`<img src="/assets/${P(e)}" width="${t}" height="${n}" alt="${P(r)}" loading="lazy" decoding="async">`;if(!i?.length)return a;let o=i.map(({x:e,y:t},n)=>`<span class="figure-pin" style="--pin-x:${e}%;--pin-y:${t}%">${n+1}</span>`).join(``);return`<span class="annotated-image" style="--guide-max-width:${Math.round(460*t/n)}px">${a}<span class="figure-pins" aria-hidden="true">${o}</span></span>`}function I(e){return e?.length?`<ol class="figure-guide" aria-label="中文读图指引">${e.map(({title:e,detail:t},n)=>`<li><span class="figure-guide-key" aria-hidden="true">${n+1}</span><div><b>${P(e)}</b><p>${P(t)}</p></div></li>`).join(``)}</ol>`:``}function L(e){let t=`/assets/${P(e.asset)}`,n=P(e.title);return`<figure class="paper-figure literature-figure">
    <button class="image-button" type="button" data-image="${t}" data-caption="${n}" data-cite="${P(e.citation)}" aria-label="放大${n}">
      ${F(e)}
      <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
    </button>
    <figcaption>
      <strong>${n}</strong>
      ${e.note?`<p>${P(e.note)}</p>`:``}
      ${I(e.guide)}
      <small>${e.links.map(e=>`<a href="${P(e.url)}" target="_blank" rel="noopener noreferrer">${P(e.label)}</a>`).join(``)}</small>
    </figcaption>
  </figure>`}var R=`Kamo 等，Chem. Sci. 2021, 12, 5926–5937`,z=`https://doi.org/10.1039/D1SC00731A`,B=[{x:35,y:20,title:`五段肽`,detail:`顶排深蓝色条是五个起始肽段。三段的连接端暂时由保护基封闭。`},{x:74.3,y:22.55,title:`四次连接`,detail:`右上两段开始组装。钌催化去保护开放下一处连接端，逐段延长。`},{x:42.1,y:89.3,title:`去硫恢复目标序列`,detail:`全长产物中的临时半胱氨酸转为原序列的丙氨酸。`}];function V(e,t,n,r,i,a,o){return`<figure class="paper-figure case-figure">
    <button class="image-button" type="button" data-image="/assets/${e}.png" data-caption="${t}" data-cite="${R}，第 ${r} 页。原图裁切，CC BY-NC 3.0。" aria-label="放大${t}">
      ${F({asset:`${e}.png`,width:i,height:a,alt:n,guide:o})}
      <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
    </button>
    <figcaption>${t}${I(o)}</figcaption>
  </figure>`}var H=`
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
        <p>设计中的临时半胱氨酸参与捕获和分子内酰基迁移。四处肽键形成后，${N(`desulfurization`)}将这些残基转为原序列的丙氨酸。反相高效液相色谱用于分离全长产物。<a href="#mechanism-steps">查看天然化学连接的成键过程</a>。</p>
      </article>
    </div>
    <div>${V(`h12-route`,`五段肽的连接路线`,`五个 H1.2 肽段经过四次连接和去硫形成全长产物`,5930,2312,1468,B)}<p class="source-line">路线图保留原文标注。个别残基编号与正文不一致，编号以论文正文为准。</p></div>
  </div>
  <div class="case-data" id="h12-data">
    <h3>全长链鉴定与核小体结合是两项独立证据</h3>
    <div class="case-data-grid h12-data-grid">
      ${V(`h12-product`,`全长 H1.2 的纯化与质谱`,`全长组蛋白样品的色谱和质谱`,5930,772,272)}
      ${V(`h12-binding`,`核小体结合实验`,`凝胶迁移实验，比较未修饰、精氨酸瓜氨酸化和丝氨酸磷酸化的组蛋白 H1.2`,5932,1184,772)}
    </div>
    <div class="reading-grid verification-grid">
      <div><h4>色谱检查样品分离</h4><p>色谱记录组装后产物的分离。主峰的保留时间用于追踪纯化，峰的分子身份由质谱补充确认。</p></div>
      <div><h4>质谱核对全长链</h4><p>全长链的实测分子量与理论值相符，支持目标链及修饰的组成。修饰位置由带有指定位点修饰的合成肽段定义。</p></div>
      <div><h4>重组对照检验结合功能</h4><p>电泳迁移率变动实验（${N(`emsa`)}）中，未修饰的合成蛋白和重组蛋白均与核小体组装。第 53 位精氨酸瓜氨酸化降低了结合，第 172 位丝氨酸磷酸化在该实验中的影响较小。</p></div>
    </div>
    <details class="case-question">
      <summary>体外结合差异能说明什么？</summary>
      <p>同序列的样品用于比较具体修饰对核小体结合的影响。要判断修饰在细胞内是否改变染色质组织，还需要相应的细胞实验证据。</p>
    </details>
  </div>
  <div class="section-citation">案例与裁切图像来自 <a href="${z}" target="_blank" rel="noopener noreferrer">Kamo 等，<i>Chem. Sci.</i> <b>2021</b>, <i>12</i>, 5926–5937</a>，<a href="https://creativecommons.org/licenses/by-nc/3.0/" target="_blank" rel="noopener noreferrer">CC BY-NC 3.0</a>。</div>
</section>`,U=`https://pmc.ncbi.nlm.nih.gov/articles/PMC4080428/`,se=`https://doi.org/10.1126/sciadv.1500678`,W=`Murakami 等，Sci. Adv. 2016, 2, e1500678。图像裁自原文，CC BY-NC 4.0。`,G=[{label:`Murakami 等 · 2016`,url:se},{label:`CC BY-NC 4.0`,url:`https://creativecommons.org/licenses/by-nc/4.0/`}],K=`
<article class="reading-panel" id="epo-example">
  <h3>化学合成让 EPO 糖链的作用可以逐项比较</h3>
  <p>2013 年，Wang 等合成了糖型明确的促红细胞生成素（EPO）。样品在三个天然 N 糖基化位点与一个 O 糖基化位点均带有指定糖链。小鼠外周血网织红细胞计数用于检验体内活性。</p>
  <p class="source-line epo-reference-links">
    <a href="${U}#F1" target="_blank" rel="noopener noreferrer">2013 年原文 · 糖型设计</a>
    <a href="${U}#F3" target="_blank" rel="noopener noreferrer">全长合成路线</a>
    <a href="${U}#F4" target="_blank" rel="noopener noreferrer">小鼠网织红细胞数据</a>
  </p>
  <h4>2016 年研究比较五种 N 糖基化组合</h4>
  <p>Murakami 等控制同一蛋白骨架上三处 N 糖链的位置与数目。作者对组装和折叠后的样品进行质谱、色谱与${N(`cd`)}表征，并用小鼠红细胞压积比较不同糖型的活性。</p>
  <div class="epo-figures">
    ${[{asset:`epo-glycoform-design.png`,width:1276,height:856,title:`糖链位置决定待比较的样品`,alt:`EPO 多肽链上的三个天然 N 糖基化位点、二硫键与化学连接位置`,note:`三个彩色标记对应第 24、38、83 位天冬酰胺的糖链。红圈标出片段连接位置，虚线表示二硫键。图示构建体的第 78 位为丙氨酸。`},{asset:`epo-glycoform-assembly.png`,width:1472,height:1828,title:`六段肽组装成五种不同糖型`,alt:`六个 EPO 肽段经五次天然化学连接形成全长链，图下方列出五种折叠糖型`,note:`五次天然化学连接将六段肽组装成全长链。更换带糖或不带糖的起始片段，可以控制三处 N 糖基化位点的占据情况。底部样品编号 2 至 6 对应五种糖型。`},{asset:`epo-glycoform-characterization.png`,width:1732,height:1276,title:`五种 EPO 糖型的鉴定与结构比较`,alt:`左侧为五种 EPO 糖型的电喷雾质谱，右上为样品 2 的反相高效液相色谱，右下为五种糖型的圆二色谱`,guide:[{x:9.9,y:7.8,title:`左侧 · 电喷雾质谱`,detail:`用五种糖型的离子峰核对样品 2 至 6 的分子质量。`},{x:69.5,y:8.8,title:`右上 · 反相高效液相色谱`,detail:`主峰标为样品 2，展示该糖型在反相色谱中的分离结果。`},{x:73,y:48.2,title:`右下 · 圆二色谱`,detail:`五条曲线的谱形相近，支持这些糖型具有相似的二级结构。`}]},{asset:`epo-glycoform-activity.png`,width:784,height:604,title:`小鼠实验用红细胞压积比较糖型`,alt:`柱状图比较五种合成糖型、错误折叠样品、混合物和对照组的小鼠红细胞压积`,note:`纵轴为小鼠红细胞压积。蓝、橙、绿、紫依次表示第 0、2、5、7 天。样品 2 在五种合成糖型中反应最强，商品对照 EPOGIN 的反应更强。样品 7 为错误折叠对照，样品 8 为五种糖型的混合物。`}].map(e=>L({...e,citation:W,links:G})).join(``)}
  </div>
  <div class="evidence-note"><b>读图结论。</b>在这组样品和试验条件下，糖链的位置和数量都与读数有关。两篇论文采用不同的样品与观察指标。</div>
</article>`,ce={asset:`timeline-2026-h4-synthesis.svg`,width:700,height:449,title:`H4 的糖基化肽段连接与去硫`,alt:`含 Leu37 酰肼的 H4 肽段与含临时 Cys38 和带糖 Ser47 的肽段连接。去硫恢复第 38 位丙氨酸。Ser47 保留糖基。`,note:`据原论文合成路线绘制。第 38 位临时换成半胱氨酸用于连接，去硫后恢复为丙氨酸。第 47 位丝氨酸所带的 GlcNAc 保留。全长 H4 与其他组蛋白和 DNA 重构核小体。`,citation:`依据 Han、Zhu 等的 H4 合成路线绘制。Nat. Synth. 2026, 5, 1724–1735。`,links:[{label:`Han、Zhu 等 · H4 合成原图`,url:`https://www.nature.com/articles/s44160-026-01121-5/figures/5`}]},le={"year-1969":{asset:`timeline-1969-rnase-activity.svg`,width:700,height:348,title:`合成 RNase A 能催化 RNA 分解`,alt:`1971 年实验的 RNA 底物比活性对比图。天然酶为 100%，纯化合成酶为 78%。`,note:`据 1971 年完整实验报告的数据绘制。比活性比较的是单位酶量的催化活性。`,citation:`依据 Gutte 与 Merrifield 详细实验报告的数据绘制。J. Biol. Chem. 1971, 246, 1922–1941。另见 Merrifield 诺贝尔演讲第 162 页。`,links:[{label:`Gutte 与 Merrifield · 1971 年原始数据`,url:`https://doi.org/10.1016/S0021-9258(18)62396-8`},{label:`Merrifield · 底物活性数据`,url:`https://www.nobelprize.org/uploads/2018/06/merrifield-lecture.pdf#page=14`}]},"year-2001":{asset:`timeline-2001-cys-to-ala.png`,width:477,height:518,title:`接点处的半胱氨酸经去硫变为丙氨酸`,alt:`上方接点为带硫醇侧链的半胱氨酸，下方为去硫得到的丙氨酸，两侧肽段及主链肽键均保留。`,note:`橙色和蓝色是已连接的两段肽。去硫改变接点处的侧链，主链肽键保留。图中的金属去硫对应早期路线。`,citation:`图源 Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，第 7400 页。该图概括 Yan 与 Dawson 的连接后去硫。`,links:[{label:`Yan 与 Dawson · 2001 年原始研究`,url:`https://doi.org/10.1021/ja003265m`},{label:`Agouridas 等 · 综述图源`,url:`https://doi.org/10.1021/acs.chemrev.8b00712`}]},"year-2011":{asset:`timeline-2011-hydrazide-ligation.png`,width:1532,height:447,title:`保留在链端的酰肼可用于下一轮连接`,alt:`综述路线图。上排肽段连接后保留 C 端酰肼，右上标示端基活化和硫醇捕获，下排肽硫酯与第三段肽连接。`,guide:[{x:64,y:9,title:`上排保留酰肼`,detail:`前两段肽已连接。右端的酰肼可以保留到下一轮。`},{x:94,y:9,title:`右上活化供体`,detail:`酸性亚硝酸钠活化酰肼。硫醇捕获活化产物，得到左下括号中的肽硫酯。`},{x:72,y:88,title:`下排继续延长`,detail:`肽硫酯和下一段肽发生天然化学连接，产物仍可保留新的 C 端酰肼。`}],citation:`图源 Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，第 7346 页。原始工作见 Fang 等，Angew. Chem. Int. Ed. 2011, 50, 7645–7649。`,links:[{label:`Fang 等 · 2011 年原始研究`,url:`https://doi.org/10.1002/anie.201100996`},{label:`Agouridas 等 · 综述图源`,url:`https://doi.org/10.1021/acs.chemrev.8b00712`}]},"year-2020":{asset:`timeline-2020-afps-workflow.png`,width:1758,height:585,title:`自动流动合成、纯化与折叠`,alt:`作者稿示意图标示自动流动合成装置、肽链延长、纯化与折叠所得蛋白`,note:`流动装置在固相载体上逐残基延长肽链。右侧示意纯化与折叠所得的蛋白质，活性证据来自独立实验。`,citation:`Hartrampf 等，Science 2020, 368, 980–987。裁自 MIT 收录的作者稿，CC BY-NC-SA 4.0。`,links:[{label:`Hartrampf 等 · 2020 作者稿`,url:`https://hdl.handle.net/1721.1/128762`},{label:`CC BY-NC-SA 4.0`,url:`https://creativecommons.org/licenses/by-nc-sa/4.0/`}]},"year-2025":{asset:`timeline-2025-kaha-ubiquitin.png`,width:2500,height:1964,title:`KAHA 连接制备选择性保护的泛素单体`,alt:`泛素片段组装原图，展示亮氨酸与异亮氨酸之间的接点、反应色谱和纯化产物的质谱`,guide:[{x:4.5,y:43,title:`左侧的酮酸肽段`,detail:`泛素前段的第 43 位对应亮氨酸，在肽段末端带有 α‑酮酸基团。`},{x:32.1,y:41,title:`中部的羟胺肽段`,detail:`另一段含第 44 位异亮氨酸对应的环状羟胺。连接在这两个位置之间形成主链酰胺键。`},{x:97,y:43,title:`右侧跟踪产物`,detail:`反应色谱中可观察 10a 产物峰。右下的色谱和高分辨质谱用于核对纯化后的 10a。`}],citation:`Han 等，J. Am. Chem. Soc. 2025, 147, 34238–34243。原图等比例缩小，CC BY 4.0。`,links:[{label:`Han 等 · 2025`,url:`https://doi.org/10.1021/jacs.5c11881`},{label:`CC BY 4.0`,url:`https://creativecommons.org/licenses/by/4.0/`}]},"year-2026-jul":{asset:`nucleosome-h4s47-profile.png`,width:1419,height:1109,title:`糖基化组蛋白 H4 重构的核小体`,alt:`依据 9XSF 坐标绘制的核小体模型，青绿色 DNA 缠绕组蛋白，两处金色糖基位于砖红色 H4 上`,note:`青绿色为 DNA，砖红色为两条 H4，金色标出第 47 位丝氨酸上的糖基。模型依据该论文公开的冷冻电镜结构绘制，展示重构产物与修饰位置。`,citation:`依据 Han、Zhu 等公开的冷冻电镜模型 PDB 9XSF 绘制。Nat. Synth. 2026, 5, 1724–1735。坐标采用 CC0。`,links:[{label:`PDB 9XSF · 结构坐标`,url:`https://www.rcsb.org/structure/9XSF`},{label:`出版方原图 · H4 合成与表征`,url:`https://www.nature.com/articles/s44160-026-01121-5/figures/5`}]},"year-2026-oct":{asset:`trunschke-mdpe-mucin.png`,width:1639,height:810,title:`黏蛋白糖肽可在带糖位点连接`,alt:`黏蛋白肽段在带糖丝氨酸处的连接示意图及反相色谱原图`,guide:[{x:8,y:51,title:`左侧两段糖肽`,detail:`171 以甘氨酸酰肼结尾。172 的连接端是已带糖的丝氨酸，并装有 MDPE 辅助基。黄色符号标记糖基。`},{x:48,y:33.7,title:`接合得到 173`,detail:`乙酰丙酮活化酰肼。两段在甘氨酸和带糖丝氨酸之间连成主链，产物仍带 MDPE。`},{x:78,y:43.8,title:`去除辅助基得到 174`,detail:`右侧向下的箭头标记去除 MDPE。丝氨酸侧链原有的糖基保留。`},{x:48.2,y:66.6,title:`下排用色谱核对`,detail:`E、F 对应两段起始肽，G 对应带 MDPE 的连接产物，H 对应去除辅助基后的糖肽。`}],citation:`裁自 Trunschke，2026 年博士论文，第 95 页，CC BY 4.0。相关期刊研究发表于 Angew. Chem. Int. Ed. 2026, e7203760。`,links:[{label:`Trunschke · 博士论文第 95 页`,url:`https://edoc.hu-berlin.de/server/api/core/bitstreams/15437384-1c45-46e5-8e4f-040727e16a56/content#page=109`},{label:`期刊原文`,url:`https://doi.org/10.1002/anie.7203760`},{label:`CC BY 4.0`,url:`https://creativecommons.org/licenses/by/4.0/`}]}},q={ribonuclease:{id:`year-1969`,date:`1969-01-15`,yearLabel:`1969`,navLabel:`合成有活性的酶`,category:`全链制备`,title:`固相合成得到有催化活性的核糖核酸酶`,summary:`Gutte 和 Merrifield 用固相方法组装了含 124 个残基的牛胰核糖核酸酶 A（RNase A）。肽链经氧化形成四个二硫键。作者检测到合成酶可催化 RNA 的分解。`,takeawayTitle:`合成链可折叠成有功能的酶`,takeaway:`同一团队 1971 年的完整报告显示，纯化合成酶以 RNA 为底物时的比活性约为天然酶的 78%。`,authors:`Gutte 与 Merrifield`,journal:`J. Am. Chem. Soc.`,year:1969,locator:`91, 501–502`,doi:`10.1021/ja01030a050`,keywords:[`1969`,`1971`,`RNase A`,`核糖核酸酶`,`Gutte`,`Merrifield`,`124 残基`,`二硫键`,`比活性`]},desulfurization:{id:`year-2001`,date:`2001-01-04`,yearLabel:`2001`,navLabel:`去硫拓展接点`,category:`连接位点`,title:`连接后去硫使丙氨酸也能成为接点`,summary:`Yan 和 Dawson 用半胱氨酸替代目标序列的接点丙氨酸。天然化学连接形成主链肽键，随后去除接点侧链的硫，将该残基恢复为丙氨酸。`,takeawayTitle:`接点可以选在丙氨酸处`,takeaway:`半胱氨酸的硫醇承担连接时的捕获功能。若目标蛋白还有必须保留的半胱氨酸，需在路线中安排保护或选择性去硫。`,context:{text:`Wan 和 Danishefsky 于 2007 年报道了无金属的自由基去硫。组蛋白 H1.2 和 H4 的路线均展示了临时半胱氨酸的用法。`,links:[{label:`2007 年无金属去硫`,url:`https://doi.org/10.1002/anie.200704195`},{label:`H1.2 组装案例`,url:`#h12-assembly`},{label:`H4 糖基化案例`,url:`#year-2026-jul`}]},authors:`Yan 与 Dawson`,journal:`J. Am. Chem. Soc.`,year:2001,locator:`123, 526–533`,doi:`10.1021/ja003265m`,keywords:[`2001`,`2007`,`Yan`,`Dawson`,`Wan`,`Danishefsky`,`去硫`,`自由基去硫`,`无金属去硫`,`半胱氨酸`,`丙氨酸`,`Cys`,`Ala`]},hydrazide:{id:`year-2011`,date:`2011-06-06`,yearLabel:`2011`,navLabel:`肽酰肼供体`,category:`供体活化`,title:`肽酰肼可作为肽硫酯的稳定前体`,summary:`Fang 等将与 Fmoc 固相合成兼容的 C 端肽酰肼用于供体制备。亚硝酸钠在酸性条件下将酰肼活化为酰基叠氮，硫醇将其转成肽硫酯。肽硫酯随后与 N 端半胱氨酸肽段发生天然化学连接。`,takeawayTitle:`肽段制备与供体活化可以分开`,takeaway:`肽段可以酰肼形式制备、纯化，在需要连接时才生成肽硫酯。稳定的酰肼也可留在已延长的片段末端，供下一轮使用。`,context:{text:`同一团队于 2013 年发表操作方法，图解了肽酰肼制备、供体活化与连接。`,links:[{label:`2013 年方法图解`,url:`https://www.nature.com/articles/nprot.2013.152/figures/1`}]},authors:`Fang 等`,journal:`Angew. Chem. Int. Ed.`,year:2011,locator:`50, 7645–7649`,doi:`10.1002/anie.201100996`,keywords:[`2011`,`Fang`,`肽酰肼`,`酰肼历史`,`酰肼应用`,`酰肼哪年`,`肼解`,`硫酯前体`,`硫酯怎么做`,`硫酯怎么制备`,`酰基叠氮`,`亚硝酸钠`,`潜伏硫酯`,`Fmoc`]}},J=[{id:`year-2020`,date:`2020-05-29`,yearLabel:`2020`,navLabel:`自动流动合成`,category:`单链制备`,title:`自动流动合成可制备单结构域蛋白链`,summary:`Hartrampf 等用自动流动固相合成直接制备了九种蛋白链，最长链含 164 个氨基酸残基。经纯化与折叠的产物表现出与重组对照相近的生物物理性质或酶活性。`,takeawayTitle:`较长肽链可以直接制备`,takeaway:`自动化装置缩短了肽链延伸时间。在这些单结构域目标中，直接合成提供了另一种路线。`,authors:`Hartrampf 等`,journal:`Science`,year:2020,locator:`368, 980–987`,doi:`10.1126/science.abb2491`,keywords:[`2020`,`Hartrampf`,`自动流动`,`流动固相`,`单结构域`,`164 残基`,`AFPS`]},{id:`year-2025`,date:`2025-09-11`,yearLabel:`2025`,navLabel:`KAHA 保留天然残基`,category:`连接位点`,title:`KAHA 连接也可保留连接位点的天然残基`,summary:`Han 等开发了环状二肽衍生的羟胺构件。改良的 α‑酮酸–羟胺连接（KAHA）可在连接处直接生成标准氨基酸残基。论文展示了选择性保护的泛素单体和替尔泊肽的合成。`,takeawayTitle:`连接策略可以按目标序列选择`,takeaway:`保留天然残基的 KAHA 为连接位点缺少半胱氨酸的目标提供了一个选项，适用性仍取决于具体接点。`,context:{text:`2006 年，Bode 等报道 α‑酮酸与羟胺形成酰胺。2025 年的工作改变了羟胺构件，使所测试的接点能保留所需的天然残基。`,links:[{label:`2006 年 α‑酮酸与羟胺的酰胺成键`,url:`https://doi.org/10.1002/anie.200503991`}]},authors:`Han 等`,journal:`J. Am. Chem. Soc.`,year:2025,locator:`147, 34238–34243`,doi:`10.1021/jacs.5c11881`,keywords:[`2025`,`KAHA`,`羟胺`,`环状二肽`,`泛素单体`,`替尔泊肽`,`天然残基`,`2006`,`Bode`,`α-酮酸`]},{id:`year-2026-jul`,date:`2026-07-24`,yearLabel:`2026 年 7 月`,navLabel:`中性水相连接`,category:`供体活化`,title:`同一中性水相可完成肽酰肼活化和连接`,summary:`Han、Zhu 等改用铁氰化钾与吡唑活化肽酰肼。硫醇捕获得到的肽硫酯与半胱氨酸肽段连接。研究以糖基化组蛋白 H4 展示应用，并对重构的核小体进行热稳定性测试和冷冻电镜分析。`,takeawayTitle:`中间体无需分离`,takeaway:`硫酯在同一缓冲液中生成并参与连接，两阶段之间无需调节酸碱度。`,context:{text:`2011 年的经典路线采用酸性亚硝酸盐活化肽酰肼，连接所需的供体同样是肽硫酯。`,links:[{label:`2011 年肽酰肼供体`,url:`#year-2011`}]},authors:`Han、Zhu 等`,journal:`Nat. Synth.`,year:2026,locator:`5, 1724–1735`,doi:`10.1038/s44160-026-01121-5`,keywords:[`2026`,`中性水相`,`直接连接`,`肽酰肼活化`,`组蛋白 H4`,`糖基化`,`冷冻电镜`]},{id:`year-2026-oct`,date:`2026-10-28`,yearLabel:`2026 年 10 月`,navLabel:`带修饰的连接位点`,category:`连接辅助基`,title:`连接位点可容纳糖基化或磷酸化残基`,summary:`Trunschke 等设计了含吡啶的 MDPE 连接辅助基，使所测试的肽段可以在酸性条件下连接，并容纳带 O‑糖基化或 O‑磷酸化残基的接点。论文以多重磷酸化肽和高度糖基化的黏蛋白片段为例。`,takeawayTitle:`接点设计可以保留原有修饰`,takeaway:`这些实例表明，部分带修饰的残基可直接作为连接接点，减少了因侧链修饰而避开这些接点的需要。`,context:{text:`2018 年已有乙酰丙酮活化肽酰肼的供体路线。2021 年的 MPyE 工作展示了吡啶辅助的酰基迁移。2026 年的 MDPE 路线把酰肼活化与新辅助基结合，用于带侧链修饰的接点。`,links:[{label:`2018 年酰肼活化`,url:`https://doi.org/10.1002/anie.201805191`},{label:`2021 年 MPyE 辅助连接`,url:`https://doi.org/10.1002/anie.202107158`}]},authors:`Trunschke 等`,journal:`Angew. Chem. Int. Ed.`,year:2026,locator:`e7203760`,doi:`10.1002/anie.7203760`,keywords:[`2026`,`Trunschke`,`MDPE`,`MPyE`,`乙酰丙酮`,`酸性肽连接`,`吡啶辅助基`,`连接辅助基`,`糖基化接点`,`磷酸化接点`,`黏蛋白片段`]}];[...Object.values(q),...J];var Y=[{x:26.6,y:36.7,title:`硫醇催化`,detail:`外加硫醇参与交换，生成较容易被进攻的肽硫酯。`},{x:59.3,y:21.3,title:`可逆捕获`,detail:`半胱氨酸侧链捕获供体。两段肽暂时通过硫酯连接。`},{x:66.2,y:67.4,title:`分子内酰基迁移`,detail:`末端氨基接过酰基，形成主链肽键。`}];function X(e){return`<a href="#${e.id}"><span>${e.yearLabel}</span> ${e.navLabel}</a>`}function Z(e){let t=`context`in e?`
    <div class="timeline-context">
      <p>${e.context.text}</p>
      <p class="timeline-context-links">${e.context.links.map(({label:e,url:t})=>`<a href="${t}"${t.startsWith(`#`)?``:` target="_blank" rel="noopener noreferrer"`}>${e}</a>`).join(``)}</p>
    </div>
  `:``;return`
  <article id="${e.id}" class="timeline-item" data-milestone data-search-terms="${e.keywords.join(` `)} ${e.doi}">
    <div class="timeline-date"><span class="timeline-dot"></span><strong><time datetime="${e.date}">${e.yearLabel}</time></strong><small>${e.category}</small></div>
    <div class="timeline-body">
      <h3>${e.title}</h3><p>${e.summary}</p>
      <p class="source-line"><a href="https://doi.org/${e.doi}" target="_blank" rel="noopener noreferrer">${e.authors}，<i>${e.journal}</i> <b>${e.year}</b>，${e.locator}</a></p>
      <div class="evidence-note"><b>${e.takeawayTitle}</b> ${e.takeaway}</div>
      ${t}
      ${e.id===`year-2026-jul`?L(ce):``}
    </div>
    ${L(le[e.id])}
  </article>
  `}var ue=`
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
        <p class="access-notice" role="note">禁止所有与 Anthropic 公司有关联的人员访问本站。</p>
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

    ${j}

    <section id="history" class="content-section history-section" data-nav="history">
      <div class="section-heading"><div><h2>肽段制备与连接方法的历史</h2></div><p class="section-intro">固相肽合成提供指定序列的片段，天然化学连接利用片段端基控制接点。近年的研究延长了可直接制备的肽链，也扩大了连接可接受的端基和侧链修饰范围。</p></div>
      <div class="timeline-nav" role="navigation" aria-label="历史节点">
        <a href="#year-1953"><span>1951–1953</span> 水相模型反应</a><a href="#year-1963"><span>1963</span> 固相肽合成</a>
        ${X(q.ribonuclease)}<a href="#year-1994"><span>1994</span> NCL 的建立</a>
        ${X(q.desulfurization)}${X(q.hydrazide)}
        <a href="#year-2018"><span>1994–2018</span> 历史统计</a>${J.map(X).join(``)}
      </div>
      <div class="timeline">
        <article id="year-1953" class="timeline-item">
          <div class="timeline-date"><span class="timeline-dot"></span><strong>1951–1953</strong><small>早期实验线索</small></div>
          <div class="timeline-body"><h3>半胱氨酸在水相硫酯反应中表现出选择性</h3><p>Wieland 团队在氨基酸硫酯的水相反应中观察到半胱氨酸的高反应性。硫醇交换产生硫酯中间体，该中间体经分子内酰基迁移生成酰胺。</p><div class="evidence-note"><b>模型反应的意义。</b>同一残基的硫醇和游离氨基分别参与捕获与成键。用于未保护肽段时，还需要制备合适的酰基供体，并证明连接发生在预定位置。</div>
            <p class="source-line"><span>原始研究</span> Wieland, T.; Bokelmann, E.; Bauer, L.; Lang, H. U.; Lau, H. <i>Liebigs Ann. Chem.</i> <b>1953</b>, <i>583</i>, 129–148. <span>图源</span> 综述 p. 7332。</p></div>
          <figure class="paper-figure"><button class="image-button" data-image="assets/scheme-02.png" data-caption="Wieland 等：缬氨酸硫酯与半胱氨酸在水中形成二肽。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7332。" aria-label="放大 缬氨酸与半胱氨酸的模型反应"><img src="assets/scheme-02.png" width="1975" height="785" alt="缬氨酸硫酯和半胱氨酸通过硫酯中间体形成二肽" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>缬氨酸与半胱氨酸的模型反应</figcaption></figure>
        </article>
        ${re}
        ${Z(q.ribonuclease)}
        <article id="year-1994" class="timeline-item">
          <div class="timeline-date"><span class="timeline-dot"></span><strong>1994</strong><small>方法建立</small></div>
          <div class="timeline-body"><h3>未保护肽段可以直接连接</h3><p>Dawson、Muir、Clark-Lewis 和 Kent 报道了天然化学连接。以 C 端肽硫酯和 N 端半胱氨酸肽为底物，反应在水中形成天然主链肽键。连接位点的半胱氨酸仍保有侧链硫醇，可参与二硫键形成。</p><div class="evidence-note"><b>位点选择性。</b>肽段保留其他未保护官能团，连接集中发生在指定的片段接点。</div>
            <p class="source-line"><span>原始研究</span> Dawson, P. E.; Muir, T. W.; Clark-Lewis, I.; Kent, S. B. H. <i>Science</i> <b>1994</b>, <i>266</i>, 776–779. <span>图源</span> 综述 p. 7330。</p></div>
          <figure class="paper-figure paper-wide"><button class="image-button" data-image="assets/figure-01-b.png" data-caption="天然化学连接的可逆硫醇捕获与分子内酰基迁移。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7330。" aria-label="放大 NCL 的成键示意"><img src="assets/figure-01-b.png" width="1846" height="225" alt="NCL 的肽硫酯与 N 端半胱氨酸连接示意" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>NCL 的成键示意</figcaption></figure>
        </article>
        ${Z(q.desulfurization)}
        ${Z(q.hydrazide)}
        <article id="year-2018" class="timeline-item">
          <div class="timeline-date"><span class="timeline-dot"></span><strong>1994–2018</strong><small>历史统计</small></div>
          <div class="timeline-body"><h3>合成蛋白的报道数量持续增长</h3><p>综述所汇总的历史数据呈现 1994—2018 年的增长趋势。另一项 2011—2018 年的统计显示，NCL 及其扩展方法占数据库收录连接实例的 90.7%。这个比例衡量数据库收录实例中的方法使用频率。</p><div class="evidence-note"><b>统计口径。</b>产量趋势用三年移动平均表示。方法使用比例以 2011—2018 年收录的 1196 次连接为分母。同一条蛋白链可能涉及多个连接事件。</div>
            <p class="source-line"><span>数据图源</span> Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443，p. 7331；综述数据来自 PCS database。</p></div>
          <div class="stats-figures"><figure class="paper-figure"><button class="image-button" data-image="assets/figure-02-a.png" data-caption="1994—2018 年每年化学合成蛋白质数量（三年移动平均）。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7331。" aria-label="放大 化学合成蛋白质的报道数"><img src="assets/figure-02-a.png" width="1272" height="642" alt="1994—2018 年合成蛋白质数量的三年移动平均" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>化学合成蛋白质的报道数</figcaption></figure><figure class="paper-figure"><button class="image-button" data-image="assets/figure-02-b.png" data-caption="2011—2018 年不同连接方法的使用频率。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7331。" aria-label="放大 肽段连接方法的使用频率"><img src="assets/figure-02-b.png" width="502" height="642" alt="2011—2018 年的连接实例中，NCL 及扩展方法占 90.7%" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>肽段连接方法的使用频率</figcaption></figure></div>
        </article>
        ${J.map(Z).join(``)}
      </div>
      <div class="section-citation">各节点标明原始研究和配图来源。早期机理图与历史统计亦见<a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443</a>。</div>
    </section>

    <section id="mechanism" class="content-section mechanism-section" data-nav="mechanism">
      <div class="section-heading"><div><h2>为什么能接成天然肽键？</h2></div><p class="section-intro">硫醇交换生成可逆的${N(`thioester`)}中间体。中间体的游离 N 端氨基参与分子内${N(`acyl-shift`)}，形成稳定的主链酰胺键。</p></div>
      <div class="overview-grid"><div class="overview-copy"><h3>经典 NCL 的反应路径</h3><p>肽硫酯提供酰基，N 端半胱氨酸提供相邻的侧链硫醇与游离氨基。这两个位点分别承担捕获和成键。硫醇催化剂会改变交换速率与硫酯物种的分布。</p><div class="method-chip-list"><span>肽硫酯供体</span><span>N 端半胱氨酸</span><span>硫醇交换</span><span>分子内迁移</span></div><p class="source-line"><span>原图</span> p. 7361。</p></div>
        <figure class="paper-figure overview-figure">
          <button class="image-button" type="button" data-image="/assets/figure-32.png" data-caption="天然化学连接的经典机理总览。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7361。" aria-label="放大经典 NCL 机理原图">
            ${F({asset:`figure-32.png`,width:1467,height:913,alt:`经典 NCL 机理，包括硫醇催化、可逆捕获与分子内酰基迁移`,guide:Y})}
            <span class="image-zoom-hint" aria-hidden="true">放大查看</span>
          </button>
          <figcaption>经典 NCL 机理${I(Y)}</figcaption>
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
      ${ie}
      <div class="evidence-conclusion"><span>机理收束</span><p>可逆硫醇交换将两段肽连成硫酯中间体。该中间体的分子内酰基迁移产生更稳定的天然酰胺键。</p><button class="text-link" data-image="assets/scheme-37.png" data-caption="中间硫酯经分子内酰基迁移形成肽键。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7373。" type="button">查看酰基迁移原图 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></button></div>
      <div class="section-citation">机理证据图源 Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443，第 7362–7364 页和第 7373 页。速率曲线的原始数据见 Hupe 与 Jencks，<i>J. Am. Chem. Soc.</i> <b>1977</b>, <i>99</i>, 451–464。</div>
    </section>

    ${H}

    <section id="applications" class="content-section applications-section" data-nav="applications"><div class="section-heading"><div><h2>合成能做什么，路线怎么选</h2></div><p class="section-intro">样品的结构、功能和用量决定制备路线。化学合成适合精确控制修饰位置、糖型或构型，半合成和重组表达可按目标结构与样品量评估。</p></div>
      <div class="application-layout"><div class="application-list"><article><span>01</span><div><h3>位点特异的蛋白修饰</h3><p>在指定肽段引入修饰，连接所得全长链便带有位点明确的标记或翻译后修饰。比较同序列的修饰样品与未修饰对照，可评估该位点修饰的作用。</p></div></article><article><span>02</span><div><h3>非天然构型与蛋白偶联</h3><p>片段的手性和偶联位点可按研究目标设计。镜像蛋白可用于考察手性识别，定点偶联可用于比较脂质或寡核苷酸对样品性质的影响。</p></div></article><article><span>03</span><div><h3>多片段逐次组装</h3><p>潜伏硫酯使片段在当前连接步骤中保留一个未活化的接点。连接产物纯化后，该接点可被活化，用于组装另一个片段。</p></div></article></div><div class="application-figures"><figure class="paper-figure"><button class="image-button" data-image="assets/figure-03.png" data-caption="NCL 与扩展方法的合成用途。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7332。" aria-label="放大 合成应用范围"><img src="assets/figure-03.png" width="1375" height="980" alt="蛋白修饰、非天然结构、偶联和材料用途" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>合成应用范围</figcaption></figure><figure class="paper-figure"><button class="image-button" data-image="assets/scheme-05.png" data-caption="潜伏硫酯用于多片段蛋白质合成。" data-cite="Agouridas 等，Chem. Rev. 2019, 119, 7328–7443，p. 7346。" aria-label="放大 多片段组装"><img src="assets/scheme-05.png" width="750" height="1013" alt="潜伏硫酯经连接、纯化和激活实现多片段组装" loading="lazy"><span class="image-zoom-hint" aria-hidden="true">放大查看 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#expand"></use></svg></span></button><figcaption>多片段组装</figcaption></figure></div></div>
      ${ae}
      ${K}
      <div class="section-citation">应用分类和原图见 <a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">Agouridas 等，<i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443</a>，第 7332、7346 页。</div>
    </section>

    <section id="references" class="content-section references-section" data-nav="references"><div class="section-heading"><div><h2>文献与阅读说明</h2></div><p class="section-intro">历史与机理配图来自综述。H1.2 的合成路线和功能数据来自 2021 年的原始论文。各章节均附文献出处。</p></div><ol class="reference-list"><li><span>综述与机理原图</span><p>Agouridas, V.; El Mahdi, O.; Diemer, V.; Cargoët, M.; Monbaliu, J.-C. M.; Melnyk, O. Native Chemical Ligation and Extended Methods: Mechanisms, Catalysis, Scope, and Limitations. <i>Chem. Rev.</i> <b>2019</b>, <i>119</i>, 7328–7443. <a href="https://doi.org/10.1021/acs.chemrev.8b00712" target="_blank" rel="noopener noreferrer">DOI: 10.1021/acs.chemrev.8b00712 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#link"></use></svg></a></p></li><li><span>早期水相硫酯研究</span><p>Wieland, T.; Bokelmann, E.; Bauer, L.; Lang, H. U.; Lau, H. Über Peptidsynthesen. 8. Mitteilung. <i>Liebigs Ann. Chem.</i> <b>1953</b>, <i>583</i>, 129–148.（综述参考文献 24）</p></li><li><span>天然化学连接的建立</span><p>Dawson, P. E.; Muir, T. W.; Clark-Lewis, I.; Kent, S. B. H. Synthesis of Proteins by Native Chemical Ligation. <i>Science</i> <b>1994</b>, <i>266</i>, 776–779.（综述参考文献 8）</p></li><li><span>硫醇交换动力学数据</span><p>Hupe, D. J.; Jencks, W. P. Nonlinear Structure-Reactivity Correlations. Acyl Transfer between Sulfur and Oxygen Nucleophiles. <i>J. Am. Chem. Soc.</i> <b>1977</b>, <i>99</i>, 451–464.（综述参考文献 132）</p></li>${oe}</ol><p class="reading-note">原始论文报告特定条件下的实验结果。综述以模型反应解释肽段连接机理，适用性需要由肽段实验检验。历史统计采用综述所覆盖的年份。近期节点引用独立研究。</p></section>
    ${A}
  </main>

  <footer class="site-footer"><div><span class="brand-mark">NCL</span><p>蛋白质化学合成：历史与机理<br><small>基于 Agouridas 等，<i>Chem. Rev.</i> 2019 与所引原始研究</small></p></div><a href="#top">回到顶部 <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#panel-top"></use></svg></a></footer>

  <dialog id="image-dialog" class="image-dialog" aria-label="文献原图放大视图"><div class="dialog-top"><div><p id="dialog-caption"></p><p id="image-copy-status" role="status" hidden></p></div><div class="dialog-image-actions"><button id="image-copy" type="button">复制图片</button><button id="image-close" type="button" aria-label="关闭图片"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#close"></use></svg></button></div></div><div class="dialog-image-wrap"><img id="dialog-image" alt=""></div><p id="dialog-cite" class="dialog-cite"></p></dialog>
  <dialog id="search-dialog" class="search-dialog" aria-label="网站文字搜索"><div class="search-header"><label for="site-search">搜索网站内容</label><button id="search-close" type="button" aria-label="关闭搜索"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#close"></use></svg></button></div><div class="search-field"><span aria-hidden="true"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="./icons.svg#search"></use></svg></span><input id="site-search" type="search" autocomplete="off" placeholder="试试 H1.2、硫酯、2026"></div><p class="search-hint">可搜索肽段制备、历史、机理、合成案例与文献。按 Enter 跳转。</p><div id="search-results" class="search-results" aria-live="polite"></div></dialog>
`;function Q({name:e}){return(0,p.jsx)(`svg`,{className:`icon`,width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,focusable:`false`,children:(0,p.jsx)(`use`,{href:`./icons.svg#${e}`})})}var de=ue.replace(/\/assets\/(timeline-[\w-]+\.svg)/g,`./diagrams/$1`).replace(/(src|data-image)="\/?assets\//g,(e,t)=>t+`="https://chemical-protein-synthesis.arcacdx49.chatgpt.site/assets/`);function fe(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{children:ne(de)}),(0,p.jsxs)(m,{id:`qa-open`,className:`qa-launch site-button`,variant:`filled`,size:`lg`,"aria-label":`在完整版网站使用求索（新窗口）`,onClick:()=>window.open(`https://chemical-protein-synthesis.arcacdx49.chatgpt.site/`+location.hash,`_blank`,`noopener,noreferrer`),children:[`求索 `,(0,p.jsx)(Q,{name:`sparkles`})]}),(0,p.jsx)(b,{})]})}var pe=(0,d.createRoot)(document.getElementById(`root`));(0,u.flushSync)(()=>pe.render((0,p.jsx)(fe,{})));function $(e,t=!0){let n=document.createElement(`script`);t&&(n.type=`module`),n.src=e,document.body.appendChild(n)}$(`./script.js`,!1),$(`./site-interactions.js`);{let e=document.querySelector(`#image-copy`);e&&(e.textContent=`打开原图`,e.onclick=()=>{let e=document.querySelector(`#dialog-image`);e?.src&&window.open(e.src,`_blank`,`noopener,noreferrer`)})}location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView();