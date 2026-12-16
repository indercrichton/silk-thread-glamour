export type Model = {
  slug: string;
  name: string;
  born: string;
  sources: string;
  note: string;
};

export const models: Model[] = [
  {
    slug: "chloe-toy",
    name: "Chloe Toy",
    born: "1994年5月24日，英格兰哈洛",
    sources: "IMDb nm6216487、Wikidata Q57271737 与 IAFD 表演者编号 chloetoy。",
    note: "只采用公开试看册。",
  },
  {
    slug: "holly-gibbons",
    name: "Holly Gibbons",
    born: "1986年10月14日，英格兰",
    sources: "IMDb nm8713707。",
    note: "只采用公开试看册。",
  },
  {
    slug: "natalia-forrest",
    name: "Natalia Forrest",
    born: "1988年1月19日，马尼拉；在英国长大",
    sources: "IMDb nm3817796 与 Wikidata Q99519687。Wikidata 把工作起点记在2009年。",
    note: "只用公开试看册。",
  },
  {
    slug: "honour-may",
    name: "Honour May",
    born: "1995年9月18日，英格兰柴郡麦克尔斯菲尔德",
    sources: "IMDb nm8858113、Wikidata Q91482750 与 IAFD 表演者编号 honourmay。",
    note: "只采用公开试看册。学院制服和格子校服那类标题不收。",
  },
  {
    slug: "bettie-page",
    name: "Bettie Page",
    born: "1923年4月22日，田纳西州纳什维尔；2008年12月11日去世",
    sources: "Wikimedia Commons 分类页。1955年1月她是《花花公子》的月份海报女郎。",
    note: "这里用的是权利人经 CMG Worldwide 释放、以 CC BY-SA 3.0 发布的宣传肖像，不是英国棚社的套图。照片本身的快门年份，文件页没有写死。",
  },
];

export function getModel(slug: string) {
  const model = models.find((item) => item.slug === slug);
  if (!model) throw new Error(`missing model ${slug}`);
  return model;
}
