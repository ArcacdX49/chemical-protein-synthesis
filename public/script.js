const figureBase = new URL('.', document.querySelector('#step-image').src).href;
const review = 'Agouridas 等，Chem. Rev. 2019, 119, 7328–7443';
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');

function updateAnchorOffset() {
  const root = document.documentElement;
  const previous = Number.parseFloat(getComputedStyle(root).getPropertyValue('--anchor-offset'));
  const offset = Math.ceil(header.getBoundingClientRect().height) + 24;
  const anchored = document.getElementById(location.hash.slice(1));
  const top = anchored?.getBoundingClientRect().top;
  root.style.setProperty('--anchor-offset', `${offset}px`);
  if (scrollY > 0 && Math.abs(top - previous) < 3 && Math.abs(top - offset) > 2) {
    window.scrollBy(0, top - offset);
  }
}
updateAnchorOffset();
new ResizeObserver(updateAnchorOffset).observe(header);

// Delegate scrolling to the browser compositor, including explicit chapter jumps.
function navigateToSection(selector, { updateHash = true, focus = false } = {}) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (target.hidden && target.matches('.literature-entry')) {
    target.dispatchEvent(new Event('site:reveal-reading', { bubbles: true }));
  }
  if (updateHash) history.replaceState(null, '', selector);
  if (focus) {
    const previous = target.getAttribute('tabindex');
    if (previous === null) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    if (previous === null) target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
  const behavior = motionPreference.matches ? 'instant' : 'smooth';
  if (selector === '#top') window.scrollTo({top: 0, behavior});
  else target.scrollIntoView({block: 'start', behavior});
}
window.navigateToSection = navigateToSection;
document.addEventListener('site:chapter-select', event => navigateToSection('#' + event.detail, {focus: true}));
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const selector = link.getAttribute('href');
  if (!selector || selector === '#' || !document.querySelector(selector)) return;
  event.preventDefault();
  navigateToSection(selector, { focus: true });
});

const steps = {
  donor: {
    title: '硫酯让酰基保持可转移性',
    description: '与酰胺相比，硫酯的共振给电子作用较弱，因此更容易接受亲核进攻。它是片段连接的酰基供体。制备肽段时需提前设计硫酯或其可活化前体。',
    caution: '图中共振形式解释了官能团的电子结构。取代基、离去基和反应条件也会影响速率。',
    image: figureBase + 'figure-06.png', alt: '酰基衍生物的共振式',
    figure: '供体电子结构', source: 'p. 7335',
    caption: '酰基衍生物的共振形式。', cite: `${review}，p. 7335。`
  },
  acceptor: {
    title: '半胱氨酸有相邻的两个反应位点',
    description: 'N 端半胱氨酸提供侧链硫醇和相邻的游离末端氨基。硫醇负责初始捕获，末端氨基负责后续成键。内部半胱氨酸也可能参与硫醇交换，但它没有相邻的游离主链氨基，无法通过同一路径把交换产物锁定为天然主链肽键。',
    caution: '选择性来自反应位点、邻近关系与后续迁移的共同作用。',
    image: figureBase + 'scheme-12-b.png', alt: 'N 端半胱氨酸硫醇与氨基的电离状态',
    figure: '受体双位点', source: 'p. 7350',
    caption: 'N 端半胱氨酸的相关电离平衡。', cite: `${review}，p. 7350。`
  },
  exchange: {
    title: '硫醇交换产生可逆的硫酯中间体',
    description: '半胱氨酸的侧链硫醇进攻肽硫酯，形成连接两个片段的硫酯中间体。中间体仍能与体系中的硫醇交换。加入不同的硫醇会改变供体的反应性，并影响观察到的连接速率。',
    caution: '图示的四面体中间体是解释硫醇交换的动力学模型。',
    image: figureBase + 'scheme-23.png', alt: '可逆硫醇硫酯交换与四面体中间体模型',
    figure: '可逆交换', source: 'p. 7362',
    caption: '可逆硫醇—硫酯交换及四面体中间体模型。', cite: `${review}，p. 7362。`
  },
  shift: {
    title: '分子内迁移生成天然酰胺键',
    description: '硫酯中间体的游离 N 端氨基进攻同一中间体的酰基，生成主链肽键并释放半胱氨酸的侧链硫醇。',
    caution: '酰胺产物较稳定，分子内迁移使可逆捕获能够积累全长连接产物。',
    image: figureBase + 'scheme-37.png', alt: '中间硫酯经分子内酰基迁移形成天然肽键',
    figure: '分子内迁移', source: 'p. 7373',
    caption: '中间硫酯经分子内酰基迁移形成肽键。', cite: `${review}，p. 7373。`
  }
};

const stepTabs = document.querySelector('#mechanism-selection');
const stepStatus = document.querySelector('#step-status');
const stepImageButton = document.querySelector('#step-image-button');
const stepImages = new Map();
let stepRequest = 0;

function preloadStepImage(key, initialImage) {
  if (stepImages.has(key)) return stepImages.get(key);
  const image = initialImage ?? new Image();
  image.id = 'step-image';
  image.decoding = 'async';
  image.fetchPriority = 'low';
  image.alt = steps[key].alt;
  if (!initialImage) image.src = steps[key].image;
  const ready = image.decode().then(() => image, () => {
    stepImages.delete(key);
    return null;
  });
  stepImages.set(key, ready);
  return ready;
}

Object.keys(steps).forEach(key =>
  preloadStepImage(key, key === 'donor' ? document.querySelector('#step-image') : undefined)
);

async function selectStep(key) {
  if (!Object.hasOwn(steps, key)) return;
  const request = ++stepRequest;
  stepStatus.textContent = '';
  const image = await preloadStepImage(key);
  if (request !== stepRequest) return;
  if (!image) {
    stepStatus.textContent = '图片暂未加载，请点击该步骤重试。';
    return;
  }
  const step = steps[key];
  stepTabs.dataset.selection = key;
  document.querySelector('#step-title').textContent = step.title;
  document.querySelector('#step-description').textContent = step.description;
  document.querySelector('#step-caution').textContent = step.caution;
  document.querySelector('#step-source').textContent = step.source;
  document.querySelector('#step-figcaption').textContent = step.figure;
  const shown = stepImageButton.querySelector('img');
  if (shown !== image) shown.replaceWith(image);
  stepImageButton.dataset.image = step.image;
  stepImageButton.dataset.caption = step.caption;
  stepImageButton.dataset.cite = step.cite;
}
window.selectMechanismStep = selectStep;
stepTabs.addEventListener('site:segment-select', event => selectStep(event.detail));

const imageDialog = document.querySelector('#image-dialog');
const imageElement = document.querySelector('#dialog-image');
let imageOpener = null;
function openImage(button) {
  imageOpener = button;
  imageDialog.classList.toggle('literature-image-dialog', Boolean(button.closest('.literature-figure')));
  imageElement.src = button.dataset.image;
  imageElement.alt = button.querySelector('img')?.alt || button.dataset.caption || '综述原图';
  document.querySelector('#dialog-caption').textContent = button.dataset.caption || '';
  document.querySelector('#dialog-cite').textContent = button.dataset.cite || review;
  imageDialog.showModal();
  button.setAttribute('aria-expanded', 'true');
  document.querySelector('#image-close').focus();
}
document.addEventListener('click', event => { const button = event.target.closest('[data-image]'); if (button) openImage(button); });
document.querySelector('#image-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });
imageDialog.addEventListener('close', () => {
  if (imageDialog.open) return;
  imageElement.removeAttribute('src');
  imageOpener?.setAttribute('aria-expanded', 'false');
  imageOpener?.focus();
});

const searchDialog = document.querySelector('#search-dialog');
const searchInput = document.querySelector('#site-search');
const resultBox = document.querySelector('#search-results');
const searchOpen = document.querySelector('#search-open');
const searchItems = [
  {type:'章节',title:'肽段怎么做出来',summary:'固相肽合成、链延长、端基设计与纯化',target:'#peptide-preparation',terms:'肽段制备 肽段怎么做出来 肽链怎么做 肽段怎么制备 氨基酸 SPPS 固相肽合成 Fmoc'},
  {type:'肽段制备',title:'树脂上的肽链延长',summary:'固定 C 端、脱保护、偶联与洗涤',target:'#peptide-cycle',terms:'树脂 连接臂 脱保护 偶联 羧基活化 肽键 氨基 Fmoc 保护基 洗涤'},
  {type:'肽段制备',title:'肽段端基与硫酯前体',summary:'肽酸、肽酰胺、肽酰肼与连接供体',target:'#peptide-termini',terms:'肽段端基 C端硫酯 C 端硫酯 硫酯前体 怎么制成硫酯 肽链末端 肽酰肼 连接臂 受体 供体'},
  {type:'肽段制备',title:'粗肽的纯化与鉴定',summary:'树脂上的聚集与缺失肽，反相色谱和质谱的作用',target:'#peptide-quality',terms:'粗肽 切离 缺失肽 聚集 色谱 质谱 肽段纯化 肽段鉴定'},
  {type:'章节',title:'历史时间线',summary:'水相模型实验、NCL 的建立及 2026 年研究进展',target:'#history',terms:'历史 时间线 水相 1994 蛋白质化学合成'},
  {type:'历史节点',title:'1951—1953 · 早期水相硫酯反应',summary:'Wieland 的缬氨酸硫酯与半胱氨酸模型反应',target:'#year-1953',terms:'Wieland 1951 1952 1953 硫酯 半胱氨酸 缬氨酸'},
  {type:'历史节点',title:'1963 · Merrifield 固相肽合成',summary:'用树脂上的去保护与偶联循环制备肽段',target:'#year-1963',terms:'Merrifield 1963 固相肽合成 SPPS 树脂 四肽 去保护'},
  {type:'历史节点',title:'1994 · 天然化学连接建立',summary:'Dawson 等人实现了未保护肽段的定点连接',target:'#year-1994',terms:'1994 NCL Dawson Kent Science 未保护 肽段'},
  {type:'历史节点',title:'1994—2018 · 产出与使用统计',summary:'综述记录的历史收录实例中，NCL 及扩展方法占 90.7%',target:'#year-2018',terms:'统计 2018 2011 1196 90.7 PCS'},
  {type:'机理',title:'经典 NCL 机理总览',summary:'亲核催化、可逆捕获与分子内重排',target:'#mechanism',terms:'机理 NCL 交换 捕获 重排'},
  {type:'机理步骤',title:'供体 · 硫酯的电子结构',summary:'酰基衍生物的共振形式',target:'#mechanism',step:'donor',terms:'硫酯 供体 共振 酰基 电子结构'},
  {type:'机理步骤',title:'受体 · N 端半胱氨酸',summary:'硫醇与氨基的电离状态',target:'#mechanism',step:'acceptor',terms:'半胱氨酸 受体 双位点 硫醇 氨基 电离'},
  {type:'机理步骤',title:'捕获 · 可逆硫醇交换',summary:'四面体中间体模型解释可逆交换',target:'#mechanism',step:'exchange',terms:'可逆 交换 四面体 中间体 捕获'},
  {type:'机理步骤',title:'重排 · 天然肽键形成',summary:'生成主链肽键的分子内酰基迁移',target:'#mechanism',step:'shift',terms:'重排 迁移 肽键 酰胺键'},
  {type:'机理证据',title:'交换反应的速率关系',summary:'Hupe 与 Jencks 的模型反应数据',target:'#evidence',terms:'Figure 33 速率 动力学 Bronsted Brønsted Hupe Jencks 1977'},
  {type:'机理证据',title:'亲核催化',summary:'硫酯交换与半胱氨酸捕获',target:'#evidence',terms:'催化 亲核 芳基硫醇'},
  {type:'机理证据',title:'怎样解读机理证据',summary:'区分模型路径、速率观察和产物验证',target:'#evidence-reading',terms:'对照 证据 机理模型 速率 观察'},
  {type:'制备案例',title:'组蛋白 H1.2 的全化学合成',summary:'Kamo 等于 2021 年用天然化学连接组装 212 残基的 H1.2',target:'#h12-case',terms:'H1.2 H12 组蛋白 Kamo 2021 212 残基 合成 制备 案例'},
  {type:'案例步骤',title:'H1.2 的五段设计',summary:'固相制备五个肽段，分别控制瓜氨酸化和磷酸化的位置',target:'#h12-design',terms:'H1.2 连接位点 分段 SPPS Fmoc R53 S172 切点'},
  {type:'案例步骤',title:'H1.2 的全长组装',summary:'四次天然化学连接与去硫，恢复原序列',target:'#h12-assembly',terms:'H1.2 连接 钌催化 去硫 全长 Ala'},
  {type:'案例数据',title:'H1.2 的产物与功能验证',summary:'色谱、质谱及体外核小体结合对照',target:'#h12-data',terms:'H1.2 组蛋白 验证 色谱 质谱 核小体 EMSA 瓜氨酸化 磷酸化'},
  {type:'应用',title:'化学合成的用途',summary:'修饰、D-蛋白、蛋白偶联与多片段组装',target:'#applications',terms:'应用 修饰 D蛋白 多片段 潜伏硫酯'},
  {type:'路线比较',title:'全化学合成、半合成与表达',summary:'按目标结构、片段溶解性、收率和折叠条件评估路线',target:'#method-choice',terms:'方法 选型 路线 去硫 半合成 重组表达 EPL 局限 收率 溶解性'},
  {type:'应用案例',title:'EPO 糖型的化学合成与功能比较',summary:'糖链位点、全长组装、结构表征与小鼠红细胞压积',target:'#epo-example',terms:'EPO 糖型 糖基化 糖蛋白 促红细胞生成素 Wang 2013 Murakami 2016 圆二色谱 网织红细胞 红细胞压积'},
  {type:'文献',title:'综述与原始研究',summary:'Agouridas 2019、Wieland 1953、Dawson 1994、Hupe 与 Jencks 1977',target:'#references',terms:'文献 DOI Agouridas Chem Rev Science Wieland Dawson Hupe Jencks'}
];
searchItems.push({type:'章节',title:'拓展阅读',summary:'按主题阅读天然化学连接相关论文',target:'#further-reading',terms:'拓展阅读 知识库 论文 DOI 文献'});
document.querySelectorAll('[data-milestone]').forEach(entry => {
  searchItems.push({
    type: '历史节点',
    title: `${entry.querySelector('time').textContent} · ${entry.querySelector('h3').textContent}`,
    summary: entry.querySelector('.timeline-body > p').textContent,
    target: `#${entry.id}`,
    terms: entry.dataset.searchTerms,
  });
});
document.querySelectorAll('.literature-entry').forEach(entry => {
  searchItems.push({
    type: '拓展文献',
    title: entry.querySelector('h3').textContent,
    summary: entry.querySelector('p:not(.literature-citation)').textContent,
    target: `#${entry.id}`,
    terms: `${entry.textContent} ${entry.dataset.searchTerms || ''}`,
  });
});
const normalize = text => text.toLowerCase().normalize('NFKC').replace(/[‐‑–—]/g, '-').replace(/\s+/g,' ').trim();
let shownResults = [];
let glassActionGroup = 0;
window.mountSiteGlassActions = function (parent, className, actions) {
  const mount = document.createElement('div');
  mount.className = className;
  mount.dataset.glassActions = String(++glassActionGroup);
  mount.glassActions = actions;
  parent.append(mount);
  mount.dispatchEvent(new Event('site:glass-actions', {bubbles: true}));
};

function renderResults() {
  const q = normalize(searchInput.value);
  resultBox.replaceChildren();
  if (!q) { resultBox.innerHTML = '<p class="search-empty">输入关键词，查找章节或文献。</p>'; shownResults=[]; return; }
  const words = q.split(' ').filter(Boolean);
  shownResults = searchItems.map(item => ({...item,score:words.reduce((sum,word)=>sum+(normalize(item.title).includes(word)?4:0)+(normalize(item.terms).includes(word)?2:0)+(normalize(item.summary).includes(word)?1:0),0)})).filter(item=>item.score>=words.length).sort((a,b)=>b.score-a.score).slice(0,8);
  if (!shownResults.length) { resultBox.innerHTML = '<p class="search-empty">没有匹配结果。可试试“硫酯”“H1.2”“2026”。</p>'; return; }
  window.mountSiteGlassActions(resultBox, 'search-result-list', shownResults.map((item,index) => ({
    label: item.title, eyebrow: item.type, summary: item.summary, featured: index === 0, onSelect: () => goTo(item),
  })));
}
function goTo(item){if(item.step)selectStep(item.step);searchDialog.close();navigateToSection(item.step?'#mechanism-steps':item.target,{focus:true});}
function openSearch(){
  searchDialog.showModal();
  searchOpen.setAttribute('aria-expanded','true');
  searchInput.value='';
  renderResults();
  searchInput.focus();
}
searchOpen.addEventListener('click',openSearch);
document.querySelector('#search-close').addEventListener('click',()=>searchDialog.close());
searchDialog.addEventListener('close', () => {
  if (!searchDialog.open) searchOpen.setAttribute('aria-expanded','false');
});
searchDialog.addEventListener('click',event=>{if(event.target===searchDialog)searchDialog.close()});
searchInput.addEventListener('input',renderResults);
searchInput.addEventListener('keydown',event=>{if(event.key==='Enter'&&shownResults.length){event.preventDefault();goTo(shownResults[0])}});
document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!searchDialog.open)openSearch();else searchInput.focus()}});

const progress = document.querySelector('#reading-progress');
const chapterNav = document.querySelector('#site-nav');
const mobileNavLinks = [...chapterNav.querySelectorAll('.site-mobile-chapters a')];
const navSections = [...document.querySelectorAll('section[data-nav]')];
let sectionOffsets = [];
let scrollRange = 0;
let scrollPending = false;
let activeNavId;
function measureSections() {
  scrollRange = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  sectionOffsets = navSections.map(section => ({ id: section.id, top: section.getBoundingClientRect().top + scrollY }));
  updateProgress();
}
function updateProgress() {
  const y = scrollY;
  progress.style.transform = `scaleX(${scrollRange > 0 ? Math.min(1, Math.max(0, y / scrollRange)) : 0})`;
  const current = sectionOffsets.findLast(section => section.top <= y + Math.min(innerHeight * .3, 240))?.id;
  scrollPending = false;
  if (current === activeNavId) return;
  activeNavId = current;
  chapterNav.dataset.chapter = current ?? '';
  mobileNavLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateProgress)}},{passive:true});
addEventListener('resize', measureSections);
new ResizeObserver(measureSections).observe(document.body);
document.fonts.ready.then(measureSections);
measureSections();
