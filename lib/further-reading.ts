export const readingTopics = {
  reactivity: "反应性与机理",
  segments: "肽段与硫酯供体",
  assembly: "连接与组装",
  applications: "结构与功能应用",
  reviews: "专题综述",
} as const;

type ReadingPaper = {
  id: string;
  topic: keyof typeof readingTopics;
  title: string;
  authors: string;
  journal: string;
  year: number;
  volume: string;
  locator: string;
  doi: string;
  note: string;
  keywords: string[];
};

export const furtherReading: ReadingPaper[] = [
  {
    id: "maguire-2020", topic: "reactivity",
    title: "N-Terminal speciation for native chemical ligation",
    authors: "Maguire, O. R.; Zhu, J.; Brittain, W. D. G.; Hudson, A. S.; Cobb, S. L.; O’Donoghue, A. C.",
    journal: "Chem. Commun.", year: 2020, volume: "56", locator: "6114–6117", doi: "10.1039/d0cc01604g",
    note: "测定 N 端半胱氨酸的电离状态，解释酸碱条件如何改变反应性物种的比例。",
    keywords: ["电离","酸碱","pH","N 端半胱氨酸"],
  },
  {
    id: "sanchez-campillo-2024", topic: "reactivity",
    title: "Kinetic and Mechanistic Studies of Native Chemical Ligation with Phenyl α-Selenoester Peptides",
    authors: "Sánchez-Campillo, I.; Blanco-Canosa, J. B.",
    journal: "JACS Au", year: 2024, volume: "4", locator: "4374–4382", doi: "10.1021/jacsau.4c00705",
    note: "用苯基硒酯模型肽的动力学数据检验交换与酰基迁移。读图时应保留硒酯供体这一适用条件。",
    keywords: ["动力学","速率","硒酯","酰基迁移"],
  },
  {
    id: "wang-2011", topic: "reactivity",
    title: "Theoretical Analysis of the Detailed Mechanism of Native Chemical Ligation Reactions",
    authors: "Wang, C.; Guo, Q.-X.; Fu, Y.",
    journal: "Chem. Asian J.", year: 2011, volume: "6", locator: "1241–1251", doi: "10.1002/asia.201000760",
    note: "以计算模型比较交换和酰基迁移的候选路径与能垒，可供对照实验动力学。",
    keywords: ["理论计算","能垒","酰基迁移"],
  },
  {
    id: "fields-noble-1990", topic: "segments",
    title: "Solid phase peptide synthesis utilizing 9-fluorenylmethoxycarbonyl amino acids",
    authors: "Fields, G. B.; Noble, R. L.",
    journal: "Int. J. Pept. Protein Res.", year: 1990, volume: "35", locator: "161–214", doi: "10.1111/j.1399-3011.1990.tb00939.x",
    note: "Fmoc 固相肽合成早期综述。涵盖固相载体、连接臂、侧链保护和溶剂化。",
    keywords: ["SPPS", "Fmoc", "树脂", "连接臂", "固相肽合成"],
  },
  {
    id: "behrendt-2016", topic: "segments",
    title: "Advances in Fmoc solid-phase peptide synthesis",
    authors: "Behrendt, R.; White, P.; Offer, J.",
    journal: "J. Pept. Sci.", year: 2016, volume: "22", locator: "4–27", doi: "10.1002/psc.2836",
    note: "综述 Fmoc 合成的副反应、难合成肽与修饰氨基酸。肽硫酯小节比较了组装后制备 C 端硫酯的策略。",
    keywords: ["Fmoc", "肽硫酯", "肽酰肼", "硫酯前体", "副反应", "肽段制备"],
  },
  {
    id: "isidro-llobet-2009", topic: "segments",
    title: "Amino Acid-Protecting Groups",
    authors: "Isidro-Llobet, A.; Álvarez, M.; Albericio, F.",
    journal: "Chem. Rev.", year: 2009, volume: "109", locator: "2455–2504", doi: "10.1021/cr800323s",
    note: "按氨基、羧基、侧链和主链的位置整理保护策略，适合理解为什么能单独解除链端保护。",
    keywords: ["保护基", "正交保护", "Fmoc", "侧链", "氨基酸"],
  },
  {
    id: "el-faham-2011", topic: "segments",
    title: "Peptide Coupling Reagents, More than a Letter Soup",
    authors: "El-Faham, A.; Albericio, F.",
    journal: "Chem. Rev.", year: 2011, volume: "111", locator: "6557–6602", doi: "10.1021/cr100048w",
    note: "比较羧基活化和偶联方法，并解释偶联过程中可能发生的构型变化。",
    keywords: ["偶联试剂", "羧基活化", "肽键", "成键", "差向异构"],
  },
  {
    id: "paravizzini-2025", topic: "segments",
    title: "Backbone Protecting Groups for Enhanced Peptide and Protein Synthesis",
    authors: "Paravizzini, S. J.; Haugaard-Kedström, L. M.; Hutton, C. A.; Karas, J. A.",
    journal: "Angew. Chem. Int. Ed.", year: 2025, volume: "64", locator: "e202509939", doi: "10.1002/anie.202509939",
    note: "解释固相上的肽链聚集为何妨碍延链，并比较用临时主链保护改善难合成序列的策略。",
    keywords: ["主链保护", "聚集", "假脯氨酸", "难合成肽段", "SPPS"],
  },
  {
    id: "ferrazzano-2022", topic: "segments",
    title: "Sustainability in peptide chemistry: current synthesis and purification technologies and future challenges",
    authors: "Ferrazzano, L.; Catani, M.; Cavazzini, A.; Martelli, G.; Corbisiero, D.; Cantelmi, P.; Fantoni, T.; Mattellone, A.; De Luca, C.; Felletti, S.; Cabri, W.; Tolomelli, A.",
    journal: "Green Chem.", year: 2022, volume: "24", locator: "975–1020", doi: "10.1039/D1GC04387K",
    note: "比较固相、液相和化学酶法制备，以及制备色谱中的纯度与回收量取舍。",
    keywords: ["制备纯化", "色谱", "粗肽", "回收率", "固相", "液相"],
  },
  {
    id: "ingenito-1999", topic: "segments",
    title: "Solid Phase Synthesis of Peptide C-Terminal Thioesters by Fmoc/t-Bu Chemistry",
    authors: "Ingenito, R.; Bianchi, E.; Fattori, D.; Pessi, A.",
    journal: "J. Am. Chem. Soc.", year: 1999, volume: "121", locator: "11369–11374", doi: "10.1021/ja992668n",
    note: "展示可与 Fmoc 固相肽合成衔接的 C 端硫酯制备方法。",
    keywords: ["Fmoc","固相","C端硫酯","供体"],
  },
  {
    id: "hou-2011", topic: "segments",
    title: "Peptidyl N,N-Bis(2-mercaptoethyl)-amides as Thioester Precursors for Native Chemical Ligation",
    authors: "Hou, W.; Zhang, X.; Li, F.; Liu, C.-F.",
    journal: "Org. Lett.", year: 2011, volume: "13", locator: "386–389", doi: "10.1021/ol102735k",
    note: "用肽酰胺型前体提供连接所需的硫酯，可与直接制备硫酯的方法对照。",
    keywords: ["硫酯前体","肽酰胺","供体","双巯基乙基"],
  },
  {
    id: "elashal-2017", topic: "segments",
    title: "Serine promoted synthesis of peptide thioester-precursor on solid support for native chemical ligation",
    authors: "Elashal, H. E.; Sim, Y. E.; Raj, M.",
    journal: "Chem. Sci.", year: 2017, volume: "8", locator: "117–123", doi: "10.1039/c6sc02162j",
    note: "用丝氨酸辅助构建固相硫酯前体，并考察前体制备的序列适用性。",
    keywords: ["丝氨酸","硫酯前体","固相","肽段制备"],
  },
  {
    id: "canne-1996", topic: "assembly",
    title: "Extending the Applicability of Native Chemical Ligation",
    authors: "Canne, L. E.; Bark, S. J.; Kent, S. B. H.",
    journal: "J. Am. Chem. Soc.", year: 1996, volume: "118", locator: "5891–5896", doi: "10.1021/ja960398s",
    note: "以可拆卸的连接辅助基研究非半胱氨酸连接位点。",
    keywords: ["连接辅助基","非半胱氨酸","接点"],
  },
  {
    id: "bang-2004", topic: "assembly",
    title: "A One-Pot Total Synthesis of Crambin",
    authors: "Bang, D.; Kent, S. B. H.",
    journal: "Angew. Chem. Int. Ed.", year: 2004, volume: "43", locator: "2534–2538", doi: "10.1002/anie.200353540",
    note: "以植物蛋白 Crambin 展示多段肽在同一体系中的组装。",
    keywords: ["Crambin","一锅法","多片段"],
  },
  {
    id: "bang-2006", topic: "assembly",
    title: "Kinetically Controlled Ligation for the Convergent Chemical Synthesis of Proteins",
    authors: "Bang, D.; Pentelute, B. L.; Kent, S. B. H.",
    journal: "Angew. Chem. Int. Ed.", year: 2006, volume: "45", locator: "3985–3988", doi: "10.1002/anie.200600702",
    note: "利用供体反应性的差异控制连接顺序，以 Crambin 验证汇聚组装。",
    keywords: ["Crambin","汇聚组装","动力学控制","多片段"],
  },
  {
    id: "ollivier-2012", topic: "assembly",
    title: "A One-Pot Three-Segment Ligation Strategy for Protein Chemical Synthesis",
    authors: "Ollivier, N.; Vicogne, J.; Vallin, A.; Drobecq, H.; Desmet, R.; El Mahdi, O.; Leclercq, B.; Goormachtigh, G.; Fafeur, V.; Melnyk, O.",
    journal: "Angew. Chem. Int. Ed.", year: 2012, volume: "51", locator: "209–213", doi: "10.1002/anie.201105837",
    note: "在同一体系中协调两种连接方式，完成三片段组装。",
    keywords: ["一锅法","三片段","多片段"],
  },
  {
    id: "wan-2007", topic: "assembly",
    title: "Free-Radical-Based, Specific Desulfurization of Cysteine: A Powerful Advance in the Synthesis of Polypeptides and Glycopolypeptides",
    authors: "Wan, Q.; Danishefsky, S. J.",
    journal: "Angew. Chem. Int. Ed.", year: 2007, volume: "46", locator: "9248–9252", doi: "10.1002/anie.200704195",
    note: "用自由基去硫扩展可选连接位点，并在多肽与糖多肽中验证。",
    keywords: ["去硫","自由基","糖多肽","接点"],
  },
  {
    id: "cano-sampaio-2026", topic: "assembly",
    title: "Chemical Ligation of Backbone N-Hydroxylated Peptides",
    authors: "Cano-Sampaio, N.; Del Valle, J. R.",
    journal: "Chem. Eur. J.", year: 2026, volume: "32", locator: "e70850", doi: "10.1002/chem.70850",
    note: "利用主链羟肟酸捕获酰基，可与经典 NCL 的硫醇捕获路径对照。",
    keywords: ["羟肟酸","酰基捕获","连接方法"],
  },
  {
    id: "shimko-2011", topic: "applications",
    title: "Preparation of Fully Synthetic Histone H3 Reveals That Acetyl-Lysine 56 Facilitates Protein Binding Within Nucleosomes",
    authors: "Shimko, J. C.; North, J. A.; Bruns, A. N.; Poirier, M. G.; Ottesen, J. J.",
    journal: "J. Mol. Biol.", year: 2011, volume: "408", locator: "187–204", doi: "10.1016/j.jmb.2011.01.003",
    note: "用化学合成制备特定位点乙酰化的组蛋白 H3，并以核小体实验检验其作用。",
    keywords: ["组蛋白","乙酰化","核小体","修饰"],
  },
  {
    id: "mcginty-2008", topic: "applications",
    title: "Chemically ubiquitylated histone H2B stimulates hDot1L-mediated intranucleosomal methylation",
    authors: "McGinty, R. K.; Kim, J.; Chatterjee, C.; Roeder, R. G.; Muir, T. W.",
    journal: "Nature", year: 2008, volume: "453", locator: "812–816", doi: "10.1038/nature06906",
    note: "用化学构建的泛素化组蛋白研究核小体中泛素化与甲基化的联系。",
    keywords: ["组蛋白","泛素化","甲基化","核小体"],
  },
  {
    id: "fierz-2011", topic: "applications",
    title: "Histone H2B ubiquitylation disrupts local and higher-order chromatin compaction",
    authors: "Fierz, B.; Chatterjee, C.; McGinty, R. K.; Bar-Dagan, M.; Raleigh, D. P.; Muir, T. W.",
    journal: "Nat. Chem. Biol.", year: 2011, volume: "7", locator: "113–119", doi: "10.1038/nchembio.501",
    note: "用位点明确的泛素化组蛋白比较局部与高阶染色质的压实行为。",
    keywords: ["组蛋白","泛素化","染色质","压实"],
  },
  {
    id: "kent-2009", topic: "reviews",
    title: "Total chemical synthesis of proteins",
    authors: "Kent, S. B. H.",
    journal: "Chem. Soc. Rev.", year: 2009, volume: "38", locator: "338–351", doi: "10.1039/b700141j",
    note: "综述固相肽段制备、片段组装与蛋白质化学应用之间的关系。",
    keywords: ["化学合成综述","入门","固相","组装"],
  },
  {
    id: "kent-2019", topic: "reviews",
    title: "Novel protein science enabled by total chemical synthesis",
    authors: "Kent, S. B. H.",
    journal: "Protein Sci.", year: 2019, volume: "28", locator: "313–328", doi: "10.1002/pro.3533",
    note: "综述全化学合成在镜像蛋白、拓扑结构和位点标记研究中的用途。",
    keywords: ["化学合成综述","镜像蛋白","拓扑","位点标记"],
  },
];
