import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";
import { models } from "@/data/models";
import { stills } from "@/data/stills";

export const metadata: Metadata = { title: "来源" };

const texts = [
  ["OT 联盟目录", "https://www.oascash.com/our-sites/"],
  ["公开试看索引", "https://www.oascash.com/free-hosted-galleries/"],
  ["宣传横幅页", "https://www.oascash.com/banners/"],
  ["OT Publishing Limited", "https://find-and-update.company-information.service.gov.uk/company/04969714"],
  ["Art-Lingerie 新闻稿，2010年2月1日", "https://ainews.xxx/2010/02/01/otcash-launches-nude-site/"],
  ["Only-Costumes 关于页", "https://www.only-costumes.com/about-us/"],
  ["Neil Kirkham，Clothing Cultures，2017", "https://intellectdiscover.com/content/journals/10.1386/cc.4.2.135_1"],
  ["Pamela Green 讣闻，《卫报》", "https://www.theguardian.com/culture/2010/may/19/pamela-green-obituary"],
  ["Penthouse 品牌历史", "https://penthousegl.com/history/"],
  ["Bettie Page 肖像文件", "https://commons.wikimedia.org/wiki/File:Bettie_Page-2.jpg"],
  ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
];

export default function ColophonPage() {
  return (
    <main>
      <Mast
        stillId="holly-office"
        kicker="来源与边界"
        title="写得下的才写，放得进的才放。"
        lede="丝缕图志是独立的视觉阅读，不是任何棚社的官方产品。一部分照片来自 oascash.com 的联盟试看索引，那不是片商自己的网站。另一部分来自各站官方模特页。没有可播放的视频，没有会员区复制，没有偷拍。"
      />
      <section className="grid gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-3 md:px-10">
        {["ot-chloe-grey", "osec-holly-mirror", "silk-nat-robe", "opq-nat-teal", "art-honour-red", "lay-chloe-grey"].map((id) => (
          <StillFrame key={id} id={id} />
        ))}
      </section>
      <div className="grid gap-10 px-5 py-10 md:grid-cols-2 md:px-10">
        <section>
          <h2 className="font-serif text-2xl">文字从哪里来</h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed">
            {texts.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="underline decoration-ink/30" target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink/70">
            IMDb、Wikidata 与 IAFD 对不上，或只能在盗版打包站上见到的，人物直接不收。价格、张数和模特总数会变，除了出版者关于页里作为存档说明写下的 Only-Costumes 数字，其余不引用。
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl">照片从哪里来</h2>
          <ul className="mt-4 space-y-4 text-sm leading-relaxed">
            {stills.map((still) => {
              const model = models.find((item) => item.slug === still.model);
              return (
                <li key={still.id}>
                  <a href={still.setUrl} className="underline decoration-ink/30" target="_blank" rel="noreferrer">
                    {model?.name} · {still.taken}
                  </a>
                  <p className="text-ink/65">{still.credit}</p>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
