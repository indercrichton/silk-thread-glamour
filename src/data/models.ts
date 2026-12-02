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
    sources:
      "IMDb nm6216487、Wikidata Q57271737 与 IAFD 表演者编号 chloetoy 记载的出生日期一致。",
    note: "她于2013年入行，当时19岁。本图志因此不使用2015年5月24日之前的影像，只采用2026年公开试看册。按出生日期和文件所在月份，这些照片对应的是她31岁或32岁的时候。",
  },
  {
    slug: "holly-gibbons",
    name: "Holly Gibbons",
    born: "1986年10月14日，英格兰",
    sources: "IMDb nm8713707 记载的出生日期。",
    note: "本图只用2026年的公开试看册。1月到6月的文件对应她39岁；11月的文件在她40岁生日之后。",
  },
  {
    slug: "natalia-forrest",
    name: "Natalia Forrest",
    born: "1988年1月19日，马尼拉；在英国长大",
    sources:
      "IMDb nm3817796 与 Wikidata Q99519687 记载同一出生日期。Wikidata 把工作起点记在2009年；IMDb 的简介写她18岁起已受到关注。",
    note: "因为早期年份和18岁这个说法同时存在，本图志不使用日期不明的旧照，只用2026年2月及以后的公开试看册。那时她已经38岁。",
  },
  {
    slug: "bettie-page",
    name: "Bettie Page",
    born: "1923年4月22日，田纳西州纳什维尔；2008年12月11日去世",
    sources:
      "Wikimedia Commons 分类页记载的生卒日期。1955年1月她是《花花公子》的月份海报女郎，当时31岁。",
    note: "这里用的是权利人经 CMG Worldwide 释放、以 CC BY-SA 3.0 发布的宣传肖像，不是英国棚社的套图。照片本身的快门年份，文件页没有写死，人物则是二十世纪中叶已经成年的海报模特。",
  },
];

export function getModel(slug: string) {
  const model = models.find((item) => item.slug === slug);
  if (!model) throw new Error(`missing model ${slug}`);
  return model;
}
