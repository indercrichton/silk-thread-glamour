export type Studio = {
  slug: string;
  name: string;
  gloss: string;
  cluster: "network" | "adjacent" | "press";
  years: string;
  threads: string[];
  summary: string;
  paragraphs: string[];
  limits: string[];
  facts: { label: string; value: string }[];
  sources: { label: string; href: string }[];
  url?: string;
  urlLabel?: string;
  stills: string[];
  /** Photographic stand-in when this dossier has no own still. Never described as that studio's set. */
  cover?: string;
  coverNote?: string;
  terms: string[];
};

export const studios: Studio[] = [
  {
    slug: "onlytease",
    name: "OnlyTease",
    gloss: "英国轻挑棚拍的旗舰",
    cluster: "network",
    years: "2002—",
    threads: ["丝袜", "秘书", "晚装", "全站"],
    summary:
      "衣服留在流程里的英国棚拍：内衣、制服、长筒袜、连裤袜和日常装，拍摄节奏是慢慢脱，而不是硬核。",
    paragraphs: [
      "出版方自己的联盟目录把 OnlyTease 的上线时间写在2002年，并把内容概括成内衣、制服、长筒袜、连裤袜和日常服装。运营公司是 OT Publishing Limited，英格兰及威尔士公司编号 04969714，2003年11月19日注册，登记地在肯特郡达特福德。站点可以早于有限公司成立，两件事实都保留。",
      "2010年2月1日，一则发自达特福德的公司新闻稿称 OTCash 是 OnlyTease 与 Only-Secretaries 等轻挑站点的家，负责人为 Paul L。英国公司登记册后来列明的重要控制人包括 Paul Damian Lawrie。本图志不把这两个名字自动并成同一个人，只并列两份公开记录。",
      "2017年，伦敦艺术大学的 Neil Kirkham 在《Clothing Cultures》发表《A very British tease》，把 onlyallsites.com 当作英国软调影像里服装物质性的个案。能从摘要核实的一点是：在这个传统里，服装不是背景，而是作品的主体。",
    ],
    limits: [
      "本图志不是 OnlyTease 的官方产品，也不进入会员区。",
      "这里只用联盟站公开试看册里的首帧，并保留原站水印。",
      "校园、啦啦队和任何把成年人扮成学生的服装，不作为本站的例子。",
    ],
    facts: [
      { label: "上线", value: "联盟目录写作2002年" },
      { label: "公司", value: "OT Publishing Limited，04969714" },
      { label: "地点", value: "肯特郡达特福德" },
      { label: "形态", value: "付费会员图库；本站不引用会变动的价格和张数" },
    ],
    sources: [
      { label: "联盟目录", href: "https://www.oascash.com/our-sites/" },
      { label: "公司登记", href: "https://find-and-update.company-information.service.gov.uk/company/04969714" },
      { label: "2010年新闻稿", href: "https://ainews.xxx/2010/02/01/otcash-launches-nude-site/" },
      {
        label: "Kirkham 2017",
        href: "https://intellectdiscover.com/content/journals/10.1386/cc.4.2.135_1",
      },
    ],
    url: "https://www.onlytease.com/",
    urlLabel: "打开 OnlyTease 官方站",
    stills: ["chloe-party", "chloe-party-2", "chloe-reveal", "chloe-silver", "chloe-silver-2", "holly-evening", "holly-evening-2", "holly-blue", "holly-blue-2", "holly-pattern", "holly-pattern-2", "holly-office", "holly-office-2", "holly-officegirl", "holly-officegirl-2", "nat-bride", "nat-bride-2", "nat-green", "nat-green-2", "nat-skirt", "nat-skirt-2", "honour-dress", "honour-dress-2", "ot-chloe-grey"],
    terms: ["tease", "stockings", "set", "heels", "secretary"],
  },
  {
    slug: "onlyallsites",
    name: "OnlyAllSites",
    gloss: "同一家出版者的通票",
    cluster: "network",
    years: "通票",
    threads: ["全站"],
    summary:
      "一张会员通行证，联盟页写明它覆盖八个站点：OnlyTease、Only-Opaques、Only-Secretaries、OnlySilkAndSatin、Only-Sportswear、Only-Costumes，以及两个以名字命名的单人存档。",
    paragraphs: [
      "OnlyAllSites 不是另一种摄影风格，而是进入这组站点的门。联盟页用同一段话描述画面：内衣、制服、长筒袜、连裤袜、日常服装，并写明内容为独家更新。",
      "八个名字里有两个单人存档。本图志不写出这两个人，也不使用他们的照片。",
      "Art-Lingerie 和 Layered-Nylons 出现在同一家联盟站的目录里，但并不在这句“八个站点”的名单中。它们各自有档案。",
    ],
    limits: [
      "通票不是本图志可以代开的入口。官方站自己办理订阅。",
      "官网首页的公开短片里有白色过膝袜，整段不放。标着 Video 的更新要进加入页，会员区里的完整套组不转载。",
      "页脚指向的 YouTube 频道能对上，但抽看的公开片在官方嵌入里被标成年龄限制，点了也不播放，所以不放进页面。",
    ],
    facts: [
      { label: "角色", value: "八站通行证，不是单独的美学" },
      { label: "名单出处", value: "oascash.com/our-sites" },
      { label: "公开频道", value: "官网页脚指向 youtube.com/onlyallsites" },
    ],
    sources: [
      { label: "联盟目录", href: "https://www.oascash.com/our-sites/" },
      { label: "公开试看索引", href: "https://www.oascash.com/free-hosted-galleries/" },
      { label: "官方 YouTube 频道", href: "https://www.youtube.com/onlyallsites" },
    ],
    url: "https://www.onlyallsites.com/",
    urlLabel: "打开 OnlyAllSites 官方站",
    stills: ["holly-evening", "chloe-opaque", "holly-blazer", "nat-silk"],
    terms: ["set", "fhg", "release"],
  },
  {
    slug: "only-opaques",
    name: "Only-Opaques",
    gloss: "不透明的连裤袜",
    cluster: "network",
    years: "2007年4月—",
    threads: ["不透明", "丝袜"],
    summary: "联盟目录写明：献给不透明长筒袜和连裤袜，2007年4月上线。",
    paragraphs: [
      "透明丝袜让皮肤从网格里透出来；不透明连裤袜把腿收成一块颜色。Only-Opaques 把这个差别做成整站，而不是一套里的偶然服装。",
      "公开试看册不止一套。针织裙、红短裙、过膝靴，各是一套。看得见的服装按那一帧写，标题里有、画面里没有的丝袜不补。",
    ],
    limits: ["会员图库不在这里。只放公开首帧。"],
    facts: [
      { label: "上线", value: "联盟目录：2007年4月" },
      { label: "命题", value: "不透明长筒袜与连裤袜" },
    ],
    sources: [{ label: "联盟目录", href: "https://www.oascash.com/our-sites/" }],
    url: "https://www.only-opaques.com/",
    urlLabel: "打开 Only-Opaques 官方站",
    stills: ["chloe-opaque", "chloe-opaque-2", "chloe-opaque-boot", "chloe-opaque-boot-2", "holly-opaque", "holly-opaque-2", "nat-opaque", "nat-opaque-2", "opq-nat-teal", "opq-nat-check", "opq-chloe-holdup", "opq-holly-gloss"],
    terms: ["opaques", "pantyhose", "denier"],
  },
  {
    slug: "only-secretaries",
    name: "Only-Secretaries",
    gloss: "成人的办公室角色",
    cluster: "network",
    years: "2008年3月—",
    threads: ["秘书", "丝袜"],
    summary:
      "联盟目录写明：2008年3月上线，英国和欧洲魅力模特穿着秘书服装。",
    paragraphs: [
      "秘书在这里是成人的职业角色：西装、衬衫、窄裙、高跟鞋、丝袜，布景是摆出来的办公桌和百叶窗。它不是校园，也不是对真实办公室的偷拍。",
      "2010年的新闻稿把 Only-Secretaries 和 OnlyTease 并列为 OTCash 已有的轻挑站点。公开试看册的水印直接写着 only-secretaries.com。",
    ],
    limits: [
      "格纹短裙配西装，仍然按成人办公室来读。本图志不收校服、学院制服和啦啦队。",
      "正面的着衣办公照不是下视领口。那个机位单独写在词表里。",
    ],
    facts: [
      { label: "上线", value: "联盟目录：2008年3月" },
      { label: "命题", value: "秘书服装中的英国与欧洲魅力模特" },
    ],
    sources: [
      { label: "联盟目录", href: "https://www.oascash.com/our-sites/" },
      { label: "2010年新闻稿", href: "https://ainews.xxx/2010/02/01/otcash-launches-nude-site/" },
    ],
    url: "https://www.only-secretaries.com/",
    urlLabel: "打开 Only-Secretaries 官方站",
    stills: ["holly-blazer", "holly-blazer-2", "chloe-sec", "chloe-sec-2", "chloe-sec-pink", "chloe-sec-pink-2", "nat-sec", "nat-sec-pink", "nat-sec-pink-2", "honour-suit", "honour-suit-2", "holly-office", "holly-office-2", "osec-holly-knit", "osec-holly-mirror", "osec-holly-camel", "sec-honour-argyle"],
    terms: ["secretary", "stockings", "downblouse"],
  },
  {
    slug: "onlysilkandsatin",
    name: "OnlySilkAndSatin",
    gloss: "丝与缎",
    cluster: "network",
    years: "2009年2月—",
    threads: ["缎面", "秘书"],
    summary: "联盟目录写明：2009年2月上线，献给丝和缎。",
    paragraphs: [
      "这一档把面料写成标题。缎面吃光，丝绸贴着身体，蕾丝只负责边缘。公开试看册的首帧有时只给缎面裙，丝袜留在同一套的其他帧里。看不见图的部分，档案里就直说。",
      "办公室也可以是缎面的：条纹衬衫、亮面短裙、肉色连裤袜。衣服仍然穿在身上。",
    ],
    limits: ["不把套组标题里写了、但首帧没出现的丝袜说成已经看见。"],
    facts: [
      { label: "上线", value: "联盟目录：2009年2月" },
      { label: "命题", value: "丝与缎" },
    ],
    sources: [{ label: "联盟目录", href: "https://www.oascash.com/our-sites/" }],
    url: "https://www.onlysilkandsatin.com/",
    urlLabel: "打开 OnlySilkAndSatin 官方站",
    stills: ["chloe-silk", "chloe-silk-2", "nat-silk", "nat-silk-2", "nat-silk-sec", "nat-silk-sec-2", "nat-silk-shine", "nat-silk-shine-2", "honour-silk", "honour-silk-2", "silk-nat-desk", "silk-nat-robe", "silk-nat-silver", "silk-chloe-lime", "silk-holly-blue", "silk-holly-plum", "silk-honour-plum", "silk-honour-green"],
    terms: ["silk", "secretary", "lighting"],
  },
  {
    slug: "art-lingerie",
    name: "Art-Lingerie",
    gloss: "从轻挑走向着丝袜的裸体",
    cluster: "adjacent",
    years: "2009 / 2010",
    threads: ["丝袜", "晚装"],
    summary:
      "同一出版传统里更靠近艺术裸体的一站：蕾丝、长筒袜，以及新闻稿所说的着丝袜的裸体。",
    paragraphs: [
      "日期有两份公开记录，本图志并列，不选一个假装唯一。联盟目录写2009年5月上线。2010年2月1日的公司新闻稿则宣布 OTCash 推出 Art-Lingerie，并引负责人 Paul L 的话，称它是 OnlyTease 的自然延伸：他们熟悉丝袜，于是把范围扩到模特穿着丝袜的艺术裸体。",
      "新闻稿点了若干当时已在行业里工作的名字。那些名字里，没有放进本辑的人物就不出现。画面用的是公开试看册：2026年 Chloe Toy 的蕾丝长裙，2025年她的一套粉色内衣，以及 Honour May 的蓝、绿两套蕾丝。",
    ],
    limits: [
      "这是邻接的裸体传统，不是 OnlyTease 那种把衣服留到最后的轻挑。",
      "不转载新闻稿里没有放进本辑的人物。",
    ],
    facts: [
      { label: "联盟页", value: "2009年5月" },
      { label: "新闻稿", value: "2010年2月1日，达特福德" },
      { label: "关系", value: "新闻稿称为 OTCash 的新站，从 OnlyTease 延伸" },
    ],
    sources: [
      { label: "联盟目录", href: "https://www.oascash.com/our-sites/" },
      { label: "2010年新闻稿", href: "https://ainews.xxx/2010/02/01/otcash-launches-nude-site/" },
    ],
    url: "https://www.art-lingerie.com/",
    urlLabel: "打开 Art-Lingerie 官方站",
    stills: ["chloe-art", "chloe-art-2", "chloe-art-pink", "chloe-art-pink-2", "honour-blue", "honour-blue-2", "honour-green", "honour-green-2", "art-honour-red", "art-honour-garter", "art-honour-blue", "art-chloe-floral", "art-holly-garter"],
    terms: ["art-nude", "stockings", "tease"],
  },
  {
    slug: "layered-nylons",
    name: "Layered-Nylons",
    gloss: "丝袜叠丝袜",
    cluster: "adjacent",
    years: "2011年9月—",
    threads: ["叠穿", "丝袜"],
    summary: "联盟目录写明：2011年9月上线，献给叠穿的连裤袜和长筒袜。",
    paragraphs: [
      "叠穿是一种具体的穿法：连裤袜压在长筒袜外面，或长筒袜压在连裤袜外面，两层光泽叠出格子和接缝。它不是更暴露，而是更讲究层次。",
      "它和 OnlyAllSites 的八站名单不在同一句里，但和那些站点一起列在 OT 联盟目录上。公开试看册使用自己的水印。首帧如果看不清两层，档案就只描述看得见的裙和光泽。",
    ],
    limits: [
      "不采用把该站写成2002年剧集的数据库条目。上线月份以出版者联盟页为准。",
      "官网首页短片里有几位没有核到年龄的人，整段不放。标着 Video 的更新要进加入页。",
    ],
    facts: [
      { label: "上线", value: "联盟目录：2011年9月" },
      { label: "命题", value: "叠穿的连裤袜与长筒袜" },
    ],
    sources: [{ label: "联盟目录", href: "https://www.oascash.com/our-sites/" }],
    url: "https://www.layered-nylons.com/",
    urlLabel: "打开 Layered-Nylons 官方站",
    stills: ["chloe-layer", "chloe-layer-2", "chloe-layer-short", "chloe-layer-short-2", "holly-layer", "holly-layer-2", "holly-layer-b", "holly-layer-b-2", "nat-layer", "nat-layer-2", "lay-chloe-grey", "lay-holly-garter", "lay-honour-desk", "lay-honour-white", "lay-nat-stair"],
    terms: ["layered", "pantyhose", "stockings"],
  },
  {
    slug: "only-costumes",
    name: "Only-Costumes",
    gloss: "已存档的服装命题",
    cluster: "network",
    years: "2016年9月2日—存档",
    threads: ["全站"],
    summary:
      "出版者关于页写明：2016年9月2日上线，现已停止单站订阅，旧作通过 OnlyAllSites 观看。",
    paragraphs: [
      "关于页说，制服和化装在 OnlyTease 的更新里一直受欢迎，秘书已经有了自己的站，于是又为其他服装单开一站。首更被描述成空乘制服、高跟鞋和白色连裤袜。本图志不点出那一套的模特名字。",
      "同一页还列出啦啦队、学院制服、万圣节、海滩救生和超级英雄等范围。学院制服和啦啦队会把成年人写成学生。那些类别不在本图志里展示。官方模特页上，百褶罩衫、格子裙和水手领也因此整套不收。",
      "放进来的是官方站模特页上的档案封面：Chloe Toy、Holly Gibbons、Honour May、Natalia Forrest。日期写在封面旁边。关于页在转入存档时写下的规模是：231位模特、906组图、十二万五千张以上的照片和211条视频。这是出版者自己的存档说明，不是本站清点的结果。视频一句只说明我们不播放它们。",
    ],
    limits: ["百褶罩衫、格子裙、水手领、啦啦队和学院制服不放进画面。", "官方站每套只公开一张封面，这里不补会员区的其余帧。"],
    facts: [
      { label: "上线", value: "关于页：2016年9月2日" },
      { label: "现状", value: "单站会员停止，存档随 OnlyAllSites" },
      { label: "版权声明", value: "关于页与2257页写明影像版权属 OT Publishing Limited" },
    ],
    sources: [
      { label: "关于页", href: "https://www.only-costumes.com/about-us/" },
      { label: "联盟目录", href: "https://www.oascash.com/our-sites/" },
    ],
    url: "https://www.only-costumes.com/",
    urlLabel: "打开 Only-Costumes 官方站",
    stills: ["oc-honour-police", "oc-chloe-cowboy", "oc-chloe-olive", "oc-holly-barre", "oc-honour-peach", "oc-nat-lace"],
    terms: ["school-code", "set"],
  },
  {
    slug: "only-sportswear",
    name: "Only-Sportswear",
    gloss: "紧身的运动装",
    cluster: "network",
    years: "2016—存档",
    threads: ["全站"],
    summary:
      "官方站首页写明 Established 2016，现已停止更新，旧作通过 OnlyAllSites 观看。画面是紧身的运动装。",
    paragraphs: [
      "only-sportswear.com 的首页标题、存档说明和图片域名都与 Only-Costumes 同一套出版系统。首页写 Established 2016，没有写到日。不把 Only-Costumes 的 9月2日挪到这里。",
      "公开试看索引没有单独列出这个站名。放进来的是官方模特页上的档案封面：哑铃、瑜伽垫、紧身裤和健身房的木杠。蝴蝶结芭蕾和封面是裸体的那几套没有收。",
    ],
    limits: ["不把封面上看不见的项目写成已经看见。", "官方站每套只公开一张封面。"],
    facts: [
      { label: "上线", value: "首页：Established 2016，未写到日" },
      { label: "现状", value: "首页写明不再更新，存档随 OnlyAllSites" },
    ],
    sources: [
      { label: "官方站", href: "https://www.only-sportswear.com/" },
      { label: "联盟目录", href: "https://www.oascash.com/our-sites/" },
    ],
    url: "https://www.only-sportswear.com/",
    urlLabel: "打开 Only-Sportswear 官方站",
    stills: ["os-holly-weights", "os-holly-purple", "os-chloe-yoga", "os-chloe-stretch", "os-nat-park", "os-honour-pole", "os-honour-gym"],
    terms: ["set", "pantyhose"],
  },
  {
    slug: "kamera",
    name: "Kamera",
    gloss: "索霍的月度裸体画报",
    cluster: "press",
    years: "1957—1968",
    threads: ["刊物"],
    summary:
      "George Harrison Marks 与 Pamela Green 1957年在伦敦苏荷区杰拉德街推出的月度画报，1968年停刊。",
    paragraphs: [
      "《卫报》的讣闻写明：Pamela Green 生于1929年3月28日，2010年5月7日去世。她和 Harrison Marks 用画片组赚来的钱，在两人居住并工作的杰拉德街房子里创办了 Kamera。Green 设计服装和背景，也以不同造型出镜，其中包括红发的 Rita Landré。创刊五周内售出十五万册。",
      "Harrison Marks 的公开传记补上地点和结尾：工作室在杰拉德街4号，Kamera 与 Solo 于1968年停刊。传记还提到，1958年的宣传材料是把 glamour 当作裸体模特隐语的早期用法之一。照片为了躲开当时含糊的淫秽法，会修掉阴毛。那是审查下的画报，不是今天的会员网站。",
      "本辑没有放入 Green 的照片。能找到的清晰影像要么版权仍在，要么认错了人。人不靠一张来路不对的图片来证明。",
    ],
    limits: ["不放版权不清的旧画报扫描。", "不把1950年代的修片尺度写成今天的轻挑。"],
    facts: [
      { label: "创刊", value: "1957年，伦敦杰拉德街" },
      { label: "停刊", value: "1968年" },
      { label: "Pamela Green", value: "1929年3月28日—2010年5月7日" },
    ],
    sources: [
      { label: "《卫报》讣闻", href: "https://www.theguardian.com/culture/2010/may/19/pamela-green-obituary" },
      { label: "Harrison Marks 传记", href: "https://en.wikipedia.org/wiki/Harrison_Marks" },
    ],
    stills: [],
    terms: ["glamour", "pinup"],
  },
  {
    slug: "penthouse",
    name: "Penthouse",
    gloss: "从伦敦出发的画报",
    cluster: "press",
    years: "1965年3月—",
    threads: ["刊物"],
    summary: "Bob Guccione 1965年在伦敦创办。美国版从1969年9月开始，后来成为主版。",
    paragraphs: [
      "品牌方的历史页写着：1965年由 Bob Guccione 在伦敦创办。维基百科的条目把英国创刊号放在1965年3月，美国版放在1969年9月。它比同期的英国画报更直接，也是后来软调与更明确色情之间那条线被往前推的地方。",
      "本图志用它标记谱系，不复刻封面。封面是别人的版权。",
    ],
    limits: ["不放官方封面。", "不把画报模特写成 OnlyTease 的班底。"],
    facts: [
      { label: "英国", value: "1965年3月，伦敦" },
      { label: "美国版", value: "1969年9月" },
      { label: "创办人", value: "Bob Guccione" },
    ],
    sources: [
      { label: "品牌历史页", href: "https://penthousegl.com/history/" },
      { label: "刊物条目", href: "https://en.wikipedia.org/wiki/Penthouse_(magazine)" },
    ],
    stills: [],
    terms: ["glamour", "softcore"],
  },
  {
    slug: "mayfair",
    name: "Mayfair",
    gloss: "对英美画报的英国回应",
    cluster: "press",
    years: "1966年8月—",
    threads: ["刊物"],
    summary:
      "1966年8月由 Fisk Publishing 创刊，后来归入 Paul Raymond Publications。不是 Paul Raymond 创办的。",
    paragraphs: [
      "刊物条目写明：Fisk Publishing 由 Brian Fisk 控制，创刊号封面日期是1966年8月，定位是回应美国的《花花公子》和刚刚在英国出现的《Penthouse》。第一任编辑是 David Campbell。后来 Kenneth Bound 把杂志卖给 Paul Raymond 的出版公司。",
      "它属于报摊上的英国魅力画报，不是一套可以按今天的会员站点来描述的棚。这一档只用文字，不放封面。",
    ],
    limits: ["不把创刊归到 Paul Raymond 名下。", "不放封面。"],
    facts: [
      { label: "创刊", value: "1966年8月，Fisk Publishing" },
      { label: "后来的出版者", value: "Paul Raymond Publications" },
    ],
    sources: [{ label: "刊物条目", href: "https://en.wikipedia.org/wiki/Mayfair_(magazine)" }],
    stills: [],
    terms: ["glamour"],
  },
  {
    slug: "raymond",
    name: "Paul Raymond",
    gloss: "剧场老板变成画报老板",
    cluster: "press",
    years: "1971—1972 的成人刊",
    threads: ["刊物"],
    summary:
      "脱衣舞剧场的经营者。1971年把 Men Only 做成成人刊物，1972年推出 Club International。",
    paragraphs: [
      "英国成人出版的概述把这两本刊物记在 Paul Raymond 名下：Men Only 在1971年，Club International 在1972年。Men Only 这个刊名更早存在过，1971年是它被做成色情画报的转折，不是宇宙里第一本同名杂志。",
      "Mayfair 是后来才进到他的公司。谱系上他代表报摊时代的英国软调出版，站在 Kamera 和网络会员站之间。",
    ],
    limits: ["不把他写成 Mayfair 的创办人。", "不放画报内页。"],
    facts: [
      { label: "Men Only", value: "1971年做成成人刊物" },
      { label: "Club International", value: "1972年" },
    ],
    sources: [
      {
        label: "英国成人出版概述",
        href: "https://en.wikipedia.org/wiki/Pornography_in_the_United_Kingdom",
      },
    ],
    stills: [],
    terms: ["softcore", "glamour"],
  },
  {
    slug: "pinup",
    name: "海报女郎",
    gloss: "大西洋对岸的前史",
    cluster: "press",
    years: "1950年代",
    threads: ["刊物"],
    summary:
      "Bettie Page 这一支美国海报，是后来“古典海报”说法回头指向的形象。她不是英国棚社的模特。",
    paragraphs: [
      "1955年1月她是《花花公子》的月份海报女郎。本辑用的肖像由权利人通过 CMG Worldwide 释放到公有授权，许可证是 CC BY-SA 3.0。",
      "把它放进星图，是为了让英国的丝袜棚拍有一个看得见的前史：笑容、刘海、颜色、面对镜头。OnlyTease 的棚是后来的、室内的、按套出售的。两者不要叠成一家公司。",
    ],
    limits: ["这不是 OnlyTease 的档案。", "不放未经授权的 Irving Klaw 原片；那些文件在美国的公有主张，并不等于中国境内已经过了保护期。"],
    facts: [
      { label: "人物", value: "Bettie Page，1923—2008" },
      { label: "许可", value: "CC BY-SA 3.0，需署名" },
    ],
    sources: [
      { label: "肖像文件页", href: "https://commons.wikimedia.org/wiki/File:Bettie_Page-2.jpg" },
      { label: "许可证", href: "https://creativecommons.org/licenses/by-sa/3.0/" },
    ],
    stills: ["bettie-page"],
    terms: ["pinup", "glamour"],
  },
];

export function getStudio(slug: string) {
  return studios.find((item) => item.slug === slug);
}

export const threads = ["全站", "丝袜", "秘书", "缎面", "不透明", "叠穿", "晚装", "刊物"] as const;
