export type Term = {
  slug: string;
  title: string;
  en: string;
  group: "wardrobe" | "camera" | "craft" | "boundary";
  summary: string;
  paragraphs: string[];
  stills: string[];
  studios: string[];
};

export const termGroups = [
  { id: "wardrobe", label: "服装" },
  { id: "camera", label: "机位" },
  { id: "craft", label: "棚拍语法" },
  { id: "boundary", label: "边界" },
] as const;

export const terms: Term[] = [
  {
    slug: "tease",
    title: "轻挑",
    en: "Tease",
    group: "wardrobe",
    summary: "把揭示做成顺序。衣服先在场，然后被拨开，观看停在还没给完的地方。",
    paragraphs: [
      "OnlyTease 这个名字把方法写成了招牌。联盟目录描述的不是一次性的裸体，而是内衣、制服、丝袜和日常装里的一套套更新。公开试看册里可以看见这个顺序：第一帧裙子还在，后面一帧同一件裙子被拉开，吊袜带才出现。",
      "轻挑因此是时间，不只是少穿。一套图有开头的着装、中间的拨弄和结尾的停留。本图志只取公开的首帧和同一套里明确的下一帧，不把会员区的整套搬过来。",
    ],
    stills: ["chloe-party", "chloe-party-2", "chloe-reveal", "chloe-silver", "chloe-silver-2", "honour-dress", "honour-dress-2", "nat-skirt", "nat-skirt-2"],
    studios: ["onlytease"],
  },
  {
    slug: "glamour",
    title: "魅力摄影",
    en: "Glamour",
    group: "craft",
    summary: "用灯、化妆和服装把身体做成可观看的形象。1950年代的英国曾经用这个词代替“裸体模特”。",
    paragraphs: [
      "Harrison Marks 的公开传记提到，1958年的宣传材料是把 glamour 用作裸体模特隐语的早期例子。那时的 Kamera 仍然要修片，以躲开含糊的淫秽法。词是委婉的，工作是棚里的。",
      "到了 OnlyTease，魅力更常停在丝袜和制服，而不是1950年代那种修过的裸体。同一个英文词，跨了半个世纪，不要读成同一种尺度。",
    ],
    stills: ["holly-evening", "honour-dress", "honour-blue", "nat-silk-shine", "bettie-page"],
    studios: ["kamera", "onlytease", "pinup"],
  },
  {
    slug: "stockings",
    title: "长筒袜",
    en: "Stockings",
    group: "wardrobe",
    summary: "到大腿的袜子，通常靠吊袜带或者自己的松紧边停住。接缝、袜口和皮肤的分界是画面的句子。",
    paragraphs: [
      "长筒袜和连裤袜不是同一种衣服。长筒袜在大腿停住，上面是皮肤或吊带；连裤袜从腰开始，是一整片。OnlyTease 的公开帧里，灰色短裙被掀开以后，看见的是吊带和袜口，那就是长筒袜。",
      "后缝、加固的袜跟袜尖、袜口花纹，都是这个类型愿意让人盯着看的细节。看不清的细节不往画面上加。",
    ],
    stills: ["chloe-reveal", "chloe-silver-2", "holly-evening", "holly-evening-2", "holly-pattern", "honour-dress", "nat-bride", "nat-skirt"],
    studios: ["onlytease", "only-secretaries"],
  },
  {
    slug: "pantyhose",
    title: "连裤袜",
    en: "Pantyhose",
    group: "wardrobe",
    summary: "从腰连到脚的一层尼龙。它可以透明，也可以厚到不透。",
    paragraphs: [
      "连裤袜把腿收成连续的颜色。蓝色、肉色、黑色，在棚灯下会变成不同的材质，而不只是“有没有穿袜子”。Holly Gibbons 那套长黑裙把蓝色连裤袜留在裙摆下面，颜色就是命题。",
    ],
    stills: ["holly-blue", "holly-blue-2", "nat-green", "nat-green-2", "holly-pattern", "nat-opaque", "honour-silk", "oc-chloe-olive", "oc-honour-peach", "os-holly-purple"],
    studios: ["onlytease", "only-opaques"],
  },
  {
    slug: "opaques",
    title: "不透明",
    en: "Opaques",
    group: "wardrobe",
    summary: "厚到看不见皮肤的连裤袜或长筒袜。Only-Opaques 把这件事做成整站。",
    paragraphs: [
      "丹数越高，尼龙越厚。不透明不是拍糊了，而是选了一双不让皮肤透出来的袜子。2007年4月上线的 Only-Opaques，在联盟目录里就用这个词做站名。",
      "公开首帧可以是针织衫和短靴配一条黑连裤袜。日常着装加上一块纯色的腿，已经是完整的轻挑。",
    ],
    stills: ["chloe-opaque", "chloe-opaque-2", "chloe-opaque-boot", "holly-opaque", "holly-opaque-2", "nat-opaque", "nat-opaque-2", "opq-chloe-holdup", "opq-holly-gloss"],
    studios: ["only-opaques"],
  },
  {
    slug: "denier",
    title: "丹数",
    en: "Denier",
    group: "wardrobe",
    summary: "尼龙粗细的旧制单位。数字小更透，数字大更厚。",
    paragraphs: [
      "本图志不给每张照片编一个丹数。试看册没有在标题里写数字，从屏幕上倒推纱线粗细会是假精确。能说的是效果：看得到皮肤纹理的是薄，腿变成一块颜色的是不透明。",
    ],
    stills: ["chloe-opaque", "holly-opaque", "nat-opaque", "holly-blue"],
    studios: ["only-opaques"],
  },
  {
    slug: "garter",
    title: "吊袜带",
    en: "Garter belt",
    group: "wardrobe",
    summary: "把长筒袜吊在腰上的带子。它让“袜子是单独的一件衣服”这件事被看见。",
    paragraphs: [
      "吊袜带是结构，不是装饰性的偶然。Chloe Toy 那套 OnlyTease 试看册的后一帧，裙子拉开，吊带才成为画面中央的线条。银色短裙那一套也是同样的顺序：第一帧裙子还在，后面一帧才看见粉色吊带。",
      "Art-Lingerie 的公开帧里，粉色一套把吊带和丝袜同时放进画面；蓝色一套的侧面也能看见吊带。绿色蕾丝那套只看见蕾丝袜口，就不把袜口说成吊带。",
    ],
    stills: ["chloe-reveal", "chloe-silver", "chloe-silver-2", "art-honour-garter", "art-honour-blue", "opq-nat-check", "honour-blue-2", "art-chloe-floral", "art-holly-garter", "lay-holly-garter", "lay-honour-white"],
    studios: ["onlytease", "art-lingerie"],
  },
  {
    slug: "silk",
    title: "丝与缎",
    en: "Silk and satin",
    group: "wardrobe",
    summary: "会反光的面料。OnlySilkAndSatin 在2009年2月把这个差别做成站点。",
    paragraphs: [
      "缎面吃光，所以棚灯要先想好。酒红吊带、黑色亮面短裙，都是面料在工作。套组标题如果还写了丝袜，而首帧没有，就分开说。",
    ],
    stills: ["chloe-silk", "chloe-silk-2", "nat-silk", "nat-silk-2", "nat-silk-shine", "nat-silk-shine-2", "nat-silk-sec", "honour-silk", "honour-silk-2", "silk-chloe-lime", "silk-holly-blue", "silk-holly-plum", "silk-honour-plum", "silk-honour-green"],
    studios: ["onlysilkandsatin"],
  },
  {
    slug: "heels",
    title: "高跟鞋",
    en: "Heels",
    group: "wardrobe",
    summary: "把身体的线条接到地面上的鞋子。颜色经常和丝袜对着干。",
    paragraphs: [
      "蓝鞋子配黑丝，露趾鞋配包臀裙，漆皮配西装。鞋子在这些试看册里不是配件，而是全身构图的最后一个点。",
    ],
    stills: ["chloe-party", "chloe-silver", "holly-blazer", "honour-dress", "holly-opaque"],
    studios: ["onlytease", "only-secretaries"],
  },
  {
    slug: "secretary",
    title: "秘书",
    en: "Secretary",
    group: "wardrobe",
    summary: "成人的办公室角色：西装、衬衫、窄裙、丝袜。布景是摆的，不是真实工位。",
    paragraphs: [
      "Only-Secretaries 2008年3月上线。联盟目录的原话方向很明确：英国和欧洲魅力模特，穿着秘书服装。本图志把它读成职业角色扮演，不读成学生。",
      "公开帧里的办公室有百叶窗、办公椅和假植物。这些道具说明它是一套布景。机位多在正面。正面的着衣照不要改名叫下视领口。",
    ],
    stills: ["holly-blazer", "holly-blazer-2", "holly-office", "holly-officegirl", "osec-holly-knit", "osec-holly-mirror", "chloe-sec", "chloe-sec-pink", "nat-sec", "nat-sec-pink", "honour-suit", "honour-suit-2", "sec-honour-argyle"],
    studios: ["only-secretaries", "onlytease"],
  },
  {
    slug: "layered",
    title: "叠穿",
    en: "Layered nylons",
    group: "wardrobe",
    summary: "连裤袜和长筒袜叠在一起穿。两层光泽叠出接缝和格子。",
    paragraphs: [
      "Layered-Nylons 的联盟目录把上线时间放在2011年9月，命题就是这种叠法。它可以是连裤袜在外，也可以是长筒袜在外。",
      "如果一张首帧主要看见裙子和外层光泽，就只写看得见的。叠层是套组的标题，不是每张图都自动展示完毕。",
    ],
    stills: ["chloe-layer", "chloe-layer-2", "chloe-layer-short", "chloe-layer-short-2", "holly-layer", "holly-layer-2", "holly-layer-b", "holly-layer-b-2", "nat-layer", "nat-layer-2", "lay-holly-garter", "lay-honour-desk", "lay-honour-white", "lay-nat-stair"],
    studios: ["layered-nylons"],
  },
  {
    slug: "downblouse",
    title: "下视领口",
    en: "Downblouse",
    group: "camera",
    summary: "在本图志里只指一种约定好的棚拍机位：成年模特穿着上衣，镜头从高于领口的位置往下看。衣服仍在身上。",
    paragraphs: [
      "这个英文词在别处大量指未经同意的俯视：街上、柜台后、别人没有答应被拍的时候。那种做法不是类型学，是侵犯。本图志不收录、不链接、不解释怎么拍。",
      "职业的版本要同时有四件事：已预约的成年模特、仍穿着的上衣、布好的灯，以及一个从上方进入领口的机位。缺一个，就不要用这个名字。",
      "本辑的秘书和衬衫照片是正面全身。它们说明“衣服留在身上的办公室套图”长什么样，但它们不是下视领口。在 OnlyTease、Only-Secretaries 和 OnlySilkAndSatin 已核过的公开试看册里，没有一帧是从领口上方看下去的。所以星图上它仍是一种机位，不是一个品牌，画面只放摆好的、正面的职业棚拍。",
    ],
    stills: ["holly-officegirl", "holly-officegirl-2", "honour-suit", "honour-suit-2", "nat-silk", "nat-silk-sec", "nat-sec-pink", "chloe-sec-pink"],
    studios: ["only-secretaries", "onlysilkandsatin"],
  },
  {
    slug: "pinup",
    title: "海报女郎",
    en: "Pin-up",
    group: "craft",
    summary: "面对镜头的、为了被钉在墙上而做的形象。笑容、颜色和轮廓先于叙事。",
    paragraphs: [
      "Bettie Page 的授权肖像是这个词的一个清晰例子：齐刘海、红唇、户外的颜色、看着镜头。1955年1月她担任《花花公子》月份海报女郎。",
      "英国后来的棚拍继承了“被观看的造型”，但换成了室内、套图和订阅。下面另外两张是 OnlyTease 和 Only-Secretaries 官方模特页上的封面，人对着镜头，不是 Bettie Page，也不是把她写成这些棚的员工。",
    ],
    stills: ["bettie-page", "ot-chloe-grey", "osec-holly-knit"],
    studios: ["pinup"],
  },
  {
    slug: "art-nude",
    title: "艺术裸体",
    en: "Art nude",
    group: "craft",
    summary: "以裸体为画面主体的棚拍或外景。在这个谱系里，它是轻挑的邻接，不是同义词。",
    paragraphs: [
      "2010年的新闻稿把 Art-Lingerie 说成 OnlyTease 的延伸：仍然是丝袜，但模特可以是裸体的。轻挑把衣服留在时间里；艺术裸体让身体成为主体。",
      "公开试看册里，这一档不只一张蕾丝长裙。Chloe Toy 另有一套粉色内衣，Honour May 有蓝、绿两套蕾丝。用这些标记邻接站，不把新闻稿里其他没有放进本辑的名字写进来。",
    ],
    stills: ["chloe-art", "chloe-art-2", "chloe-art-pink", "chloe-art-pink-2", "honour-blue", "honour-blue-2", "honour-green", "honour-green-2"],
    studios: ["art-lingerie"],
  },
  {
    slug: "set",
    title: "一套",
    en: "Set",
    group: "craft",
    summary: "一次预约、一种服装命题、一串按顺序发布的照片。卖的是一套，不是一张孤立的海报。",
    paragraphs: [
      "联盟站的公开试看按“某人、某种衣服”来命名一套。同一套里有首帧，也有后面的帧。OnlyTease 那套灰色短裙的第一帧和第三帧，就是同一套里的两个时间点。",
      "读一套的方法在单独的页面：预约、授权、服装、灯、顺序、然后才是付费图库。公开试看册只是这套流程露在外面的几张。",
    ],
    stills: ["chloe-party", "chloe-reveal", "chloe-silver", "chloe-silver-2", "honour-dress", "honour-dress-2", "oc-chloe-cowboy", "os-chloe-yoga"],
    studios: ["onlytease", "onlyallsites"],
  },
  {
    slug: "lighting",
    title: "棚灯",
    en: "Studio light",
    group: "craft",
    summary: "柔软、均匀、几乎没有意外阴影的光。它说明这是布好的，不是路过。",
    paragraphs: [
      "这些试看册的房间很亮，脸和丝袜的高光是被安排的。缎面和金属绿尤其依赖这种光，否则面料不会成为主语。",
      "偷拍的光是环境光：柜台灯、日光、监控。棚灯本身就是“这是一次工作”的证据之一，但光不能代替授权。",
    ],
    stills: ["nat-green", "nat-silk-shine", "honour-green", "chloe-silk", "holly-pattern"],
    studios: ["onlytease", "onlysilkandsatin"],
  },
  {
    slug: "release",
    title: "授权",
    en: "Model release",
    group: "craft",
    summary: "模特知道自己在拍什么，并同意这组成片被出版。没有这一步，棚拍和偷拍就分不开。",
    paragraphs: [
      "Only-Costumes 写明，相关记录由 OT Publishing Limited 保管。这是出版者对记录义务的公开声明。",
      "声明不能代替对具体的人和具体的一张公开照片的核对。",
    ],
    stills: ["holly-blazer", "honour-suit", "holly-officegirl"],
    studios: ["only-costumes", "onlytease"],
  },
  {
    slug: "fhg",
    title: "公开试看册",
    en: "Free hosted gallery",
    group: "craft",
    summary: "出版者放在 oascash.com 联盟索引上的少量样张。那不是片商自己的网站，也不是会员区。",
    paragraphs: [
      "oascash.com 是出版者的联盟索引，不是 OnlyTease 或其他片商自己的网站。试看册按日期和站点列出，每册用模特和服装命名。从这里取的照片都保留水印，并在图说里标明索引不是片商官网。各站自己的模特页封面另行注明。",
      "试看册是宣传物。把它嵌进一本独立图志，不等于获得了会员图库的权利。官方站的链接留在每张图旁边。",
    ],
    stills: ["chloe-party", "holly-evening", "nat-bride", "honour-dress", "nat-silk-shine", "holly-opaque"],
    studios: ["onlyallsites"],
  },
  {
    slug: "softcore",
    title: "软调",
    en: "Softcore",
    group: "boundary",
    summary: "有性的观看，但停在插入和行为之前。英国画报和后来的轻挑站都曾被放在这个词下面，尺度并不相同。",
    paragraphs: [
      "Kamera 修掉阴毛才敢出版；Penthouse 把正面裸体推进报摊；OnlyTease 的联盟目录则强调服装。三个都曾被叫作软调，读的时候要看年份。",
      "Kirkham 2017年的文章把 onlyallsites.com 放回“英国色情”的语境，讨论的是服装的物质性。本图志沿用这个定位，不把它写成时尚品牌的内衣广告。",
    ],
    stills: ["bettie-page", "chloe-party", "honour-blue", "nat-silk-shine"],
    studios: ["penthouse", "kamera", "onlytease"],
  },
  {
    slug: "school-code",
    title: "校园编码",
    en: "School-coded costume",
    group: "boundary",
    summary: "学院制服、格子校服、啦啦队、膝袜配书包这一类，把成年人写成学生。本图志不展示。",
    paragraphs: [
      "Only-Costumes 的关于页自己列出了学院制服和啦啦队。外观如果在借用未成年的身份，就不放入影像。",
      "秘书、空乘、晚装、新娘，是成人角色。格子短裙如果和西装、厚底鞋、办公室布景一起出现，按成人秘书来读；一旦标题或造型写成学院制服，就整套排除。",
    ],
    stills: ["chloe-sec", "honour-suit", "holly-officegirl", "oc-honour-police"],
    studios: ["only-costumes", "only-secretaries"],
  },
  {
    slug: "candid",
    title: "偷拍",
    en: "Candid / hidden camera",
    group: "boundary",
    summary: "没有约定的拍摄。街上、裙底、隐蔽镜头、别人不知道自己入画。本图志不收录。",
    paragraphs: [
      "下视领口这个词被大量用在这种影像上。职业棚拍用的是同一个英文，指的却是预约、布景和仍穿着的上衣。两者不能因为共用一个词就放在一起。",
      "没有链接，没有“如何识别偷拍站”的清单，也没有街拍样张。边界写在这里，例子只来自摆好的棚。",
    ],
    stills: ["holly-office", "holly-officegirl", "honour-suit"],
    studios: ["onlytease"],
  },
];

export function getTerm(slug: string) {
  return terms.find((item) => item.slug === slug);
}
