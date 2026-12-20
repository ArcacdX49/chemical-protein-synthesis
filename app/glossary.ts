const terms = {
  thioester: ["硫酯", "羰基碳与硫相连的酰基衍生物。在天然化学连接中，肽硫酯提供用于成键的酰基。"],
  "acyl-shift": ["酰基迁移", "酰基在同一中间体内改与另一个原子成键。在这里，酰基由硫转移到氮，形成主链肽键。"],
  desulfurization: ["去硫", "移除侧链上的硫。此处把用于连接的临时半胱氨酸恢复为目标序列中的丙氨酸。"],
  emsa: ["EMSA", "电泳迁移率变动实验。结合形成复合物后，条带的迁移位置会改变，可据此比较结合情况。"],
  cd: ["圆二色谱", "测量样品对左、右圆偏振光的吸收差异。远紫外区的谱形可用来比较蛋白质的二级结构。"],
} as const;

export function termHtml(key: keyof typeof terms) {
  const [name, definition] = terms[key];
  return `<button type="button" class="term-trigger" aria-describedby="term-${key}">${name}</button><span id="term-${key}" class="term-tooltip" role="tooltip" hidden>${definition}</span>`;
}
