export type LineageEvent = {
  year: string;
  title: string;
  text: string;
  href?: string;
  studio?: string;
  stills?: string[];
};

export const lineage: LineageEvent[] = [
  {
    year: "1950年代",
    title: "海报面对镜头",
    text: "1955年1月她是《花花公子》的月份海报女郎。这一支美国海报后来被“古典”这个词反复引用。",
    href: "/studios/pinup",
    studio: "pinup",
    stills: ["bettie-page"],
  },
  {
    year: "1957",
    title: "Kamera 在杰拉德街创刊",
    text: "Pamela Green 和 George Harrison Marks 在伦敦苏荷创办月度画报。五周内售出十五万册。1968年停刊。",
    href: "/studios/kamera",
    studio: "kamera",
  },
  {
    year: "1965年3月",
    title: "Penthouse 从伦敦出发",
    text: "Bob Guccione 在伦敦创办这本画报。美国版到1969年9月才出现，并逐渐成为主版。",
    href: "/studios/penthouse",
    studio: "penthouse",
  },
  {
    year: "1966年8月",
    title: "Mayfair 作为回应创刊",
    text: "Fisk Publishing 推出 Mayfair，回应《花花公子》和已经在英国出现的《Penthouse》。后来才卖给 Paul Raymond 的公司。",
    href: "/studios/mayfair",
    studio: "mayfair",
  },
  {
    year: "1971—1972",
    title: "Paul Raymond 的成人刊",
    text: "1971年 Men Only 被做成成人刊物，1972年 Club International 创刊。报摊上的英国软调，站在画报和后来的网站之间。",
    href: "/studios/raymond",
    studio: "raymond",
  },
  {
    year: "2002",
    title: "OnlyTease 上线",
    text: "联盟目录把这个英国轻挑站的开始写在2002年。公司 OT Publishing Limited 于2003年11月19日注册，地点在达特福德。衣服、丝袜和一套套的更新，取代了月度画报。",
    href: "/studios/onlytease",
    studio: "onlytease",
    stills: ["chloe-silver", "honour-dress", "holly-evening"],
  },
  {
    year: "2007—2009",
    title: "一个网络按面料拆开",
    text: "Only-Opaques 在2007年4月，Only-Secretaries 在2008年3月，OnlySilkAndSatin 在2009年2月。同一种棚拍被拆成不透明、秘书、丝与缎。",
    href: "/map",
    stills: ["opq-holly-gloss", "sec-honour-argyle", "silk-honour-green"],
  },
  {
    year: "2009 / 2010",
    title: "Art-Lingerie 的两份日期",
    text: "联盟页写2009年5月。2010年2月的新闻稿宣布它作为 OnlyTease 的延伸上线，方向是着丝袜的艺术裸体。两份记录都留下。",
    href: "/studios/art-lingerie",
    studio: "art-lingerie",
    stills: ["art-chloe-floral", "art-holly-garter", "art-honour-garter"],
  },
  {
    year: "2011年9月",
    title: "叠穿单独成站",
    text: "Layered-Nylons 在联盟目录里的上线月份是2011年9月。命题是连裤袜和长筒袜叠在一起。",
    href: "/studios/layered-nylons",
    studio: "layered-nylons",
    stills: ["lay-holly-garter", "lay-honour-desk", "lay-nat-stair"],
  },
  {
    year: "2016年9月2日",
    title: "Only-Costumes，随后存档",
    text: "关于页写明这一天上线，后来停止单站订阅，旧作并入 OnlyAllSites。学院制服和啦啦队写在他们的范围里，但不进入本图志的影像。",
    href: "/studios/only-costumes",
    studio: "only-costumes",
    stills: ["oc-chloe-cowboy", "oc-honour-police", "oc-holly-barre"],
  },
  {
    year: "2017",
    title: "服装被写成论文",
    text: "Neil Kirkham 在《Clothing Cultures》讨论 onlyallsites.com。能核实的定位是：英国软调影像里，服装是物质，不只是遮挡。",
    href: "/colophon",
  },
];
