import Link from "next/link";
import Image from "next/image";
import { StillFrame } from "@/components/still-frame";
import { getStill, stills } from "@/data/stills";

const rows = [
  {
    title: "晚装与轻挑",
    text: "同一套里先穿上，再拨开。每一格都是出版者公开试看册里的不同作品。",
    ids: ["chloe-party", "chloe-silver", "holly-evening-2", "honour-dress", "nat-skirt", "holly-pattern"],
  },
  {
    title: "丝袜的颜色",
    text: "白、蓝、肉色、不透明的黑。颜色本身就是这套图的句子。",
    ids: ["holly-pattern", "holly-blue", "nat-green", "holly-opaque", "nat-opaque", "chloe-opaque"],
  },
  {
    title: "秘书与缎面",
    text: "办公室是布景。衬衫扣着。缎面吃光。",
    ids: ["sec-honour-argyle", "holly-officegirl", "silk-chloe-lime", "silk-honour-green", "silk-holly-blue", "nat-silk-shine"],
  },
  {
    title: "蕾丝、吊带与叠穿",
    text: "艺术裸体站的蕾丝，和叠穿站里看得见的那一层。看不清的第二层不写进图说。",
    ids: ["art-chloe-floral", "art-holly-garter", "lay-holly-garter", "lay-honour-white", "lay-nat-stair", "lay-honour-desk"],
  },
  {
    title: "服装与运动",
    text: "Only-Costumes 和 Only-Sportswear 官方站上的档案宣传图。学院制服和格子裙不在这里。",
    ids: ["oc-honour-police", "oc-chloe-cowboy", "oc-holly-barre", "os-holly-weights", "os-chloe-yoga", "os-honour-gym"],
  },
];

export default function HomePage() {
  const hero = getStill("nat-silk-shine");
  return (
    <main>
      <section className="relative min-h-[92vh] overflow-hidden bg-ink text-paper">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
        <div className="relative flex min-h-[92vh] flex-col justify-end px-5 py-12 md:px-12 md:py-16">
          <p className="font-ui text-[11px] tracking-[0.32em] text-blush uppercase">
            第壹卷 · 公开宣传照
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.95] md:text-7xl">
            人在画面中央。
            <span className="mt-2 block text-3xl leading-snug text-paper/90 md:text-4xl">
              职业棚拍的魅力与轻挑，从官方试看开始看。
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/map" className="inline-flex h-12 items-center rounded-full bg-paper px-6 font-ui text-sm text-ink">
              进入星图
            </Link>
            <Link href="/people" className="inline-flex h-12 items-center rounded-full border border-paper/50 px-6 font-ui text-sm">
              按人物看整组
            </Link>
          </div>
        </div>
      </section>

      {rows.map((row) => (
        <section key={row.title} className="border-t border-ink/10 px-5 py-8 md:px-10">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl">{row.title}</h2>
              <p className="mt-1 max-w-xl text-sm text-ink/70">{row.text}</p>
            </div>
            <Link href="/studios" className="shrink-0 font-ui text-xs tracking-[0.14em] text-garnet uppercase">
              棚社
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {row.ids.map((id) => (
              <StillFrame key={id} id={id} caption />
            ))}
          </div>
        </section>
      ))}

      <section className="relative min-h-[46vh] overflow-hidden text-paper">
        <Image
          src={stills.find((item) => item.id === "holly-officegirl")!.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative grid gap-6 px-5 py-12 md:grid-cols-[1fr_1.2fr] md:px-10">
          <h2 className="font-serif text-3xl">先说清不收什么</h2>
          <ul className="space-y-3 text-sm leading-relaxed text-paper/90">
            <li>偷拍、隐蔽镜头、裙底、未经同意的街拍，不收录也不链接。</li>
            <li>学院制服、啦啦队和其他校园编码，不拿来当背景。</li>
            <li>没有整片，没有下载，没有会员区的整套图。公开试看册里没有官方短预告，这里也不放播放器。</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
