export type OfficialEmbed = {
  id: string;
  title: string;
  studio: string;
  model: string;
  channelName: string;
  channelUrl: string;
  watchUrl: string;
  embedUrl: string;
  corroboration: string;
  /** Authorization basis. Must be non-empty or the record is refused. */
  rights_basis: string;
  caption: string;
  duration: string;
};

export function storeOfficialEmbed(item: OfficialEmbed, into: OfficialEmbed[]) {
  if (!item.rights_basis || !item.rights_basis.trim()) {
    throw new Error("rights_basis is required");
  }
  if (!item.embedUrl.startsWith("https://www.youtube.com/embed/")) {
    throw new Error("embed is not the official iframe");
  }
  into.push(item);
  return into;
}

export type RejectedEmbed = {
  id: string;
  title: string;
  where: string;
  missing: string;
};

const channel = "https://www.youtube.com/@Onlyallsites";

export const officialEmbeds: OfficialEmbed[] = [];

export const rejectedEmbeds: RejectedEmbed[] = [
  {
    id: "chloe-toy-live-qa",
    title: "Live Q&A With Chloe Toy",
    where: "https://www.youtube.com/watch?v=m7LaqhMAj6U",
    missing: "频道能对上，时长 25:30，是完整问答。YouTube 官方嵌入打开后写着 age-restricted，只在 YouTube 站内可看。在本站页面里点击播放，currentTime 仍是 0。不能放进页面，否则页面上会出现年龄限制。核对日期 2026-12-16。",
  },
  {
    id: "honour-may-live-qa",
    title: "Live Q&A with Honour May",
    where: "https://www.youtube.com/watch?v=bZcXDG6RkeQ",
    missing: "频道能对上，时长 21:07。官方嵌入同样被 YouTube 标成 age-restricted，点击后不播放。核对日期 2026-12-16。",
  },
  {
    id: "natalia-forrest-live-qa",
    title: "Live Q&A With Natalia Forrest",
    where: "https://www.youtube.com/watch?v=zfTi2l_Tnyg",
    missing: "频道能对上，频道时长标 21:26。官方嵌入被 YouTube 标成 age-restricted，点击后不播放。核对日期 2026-12-16。",
  },
  {
    id: "oas-homepage-tour",
    title: "OnlyAllSites 首页短片",
    where: "https://www.onlyallsites.com/ 上的 oas-tour-processed.mp4",
    missing: "抽帧里有白底深条的过膝袜。它也是站内文件，不是官方嵌入，时长约五十五秒，不是完整套组。",
  },
  {
    id: "layered-homepage-tour",
    title: "Layered-Nylons 首页短片",
    where: "https://www.layered-nylons.com/ 上的 ln-homepage.mov",
    missing: "大约四十七秒的首页短片里有几位没有核到年龄的人。页面没有给出官方嵌入。完整更新要进加入页。",
  },
  {
    id: "holly-dirty-demi-bts",
    title: "Behind The Scenes With Dirty Demi And Holly Gibbons",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=D4UPZHqKnJs`,
    missing: "频道能对上，但同框的 Dirty Demi 没有核到年龄。缺第二个人的年龄依据。",
  },
  {
    id: "qa-dirty-demi",
    title: "Live Q&A With Dirty Demi",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=3xwoeoUvyGg`,
    missing: "频道能对上。Dirty Demi 没有收入本图志的人物档，缺年龄依据。",
  },
  {
    id: "qa-hattie-grace",
    title: "Live Q&A With Hattie Grace",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=WBd2mmOgafs`,
    missing: "频道能对上。Hattie Grace 没有收入本图志的人物档，缺年龄依据。",
  },
  {
    id: "qa-pippa-demi",
    title: "Live Q&A With Pippa Doll & Dirty Demi",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=YBV-hEXcSk8`,
    missing: "频道能对上。Pippa Doll 与 Dirty Demi 都没有年龄依据。",
  },
  {
    id: "qa-lauren-louise",
    title: "Live Q&A with Lauren Louise",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=Bw42M0Rxr_g`,
    missing: "频道能对上。Lauren Louise 没有收入本图志的人物档，缺年龄依据。",
  },
  {
    id: "natalia-retro-short",
    title: "Retro Shoot With Natalia Forrest",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=R3XsCEvqgDE`,
    missing: "频道和年龄都能对上，但时长只有 3:47，是短片，不是完整节目。",
  },
  {
    id: "youtube-year-in-review",
    title: "OnlyAllSites 2023 Year In Review",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=8x2zq0Mofwo`,
    missing: "频道能对上。时长约 3:48，不是完整套组。官方嵌入同样显示 age-restricted，点击后 currentTime 仍是 0。",
  },
  {
    id: "fb-tinsel-clip",
    title: "Toss The Tinsel is back",
    where: "https://www.facebook.com/officialonlyallsites/videos/1161329352936766/",
    missing: "这是官网页脚指向的 Facebook 专页上的一条公开片，时长约 1:07，是活动预告，不是完整节目。",
  },
  {
    id: "chloe-hello-clip",
    title: "Hi from Chloe",
    where: `${channel} 频道内的 https://www.youtube.com/watch?v=OEsTqNvsGPw`,
    missing: "频道能对上。时长 0:15，是打招呼短片，不是完整节目。",
  },
  {
    id: "holly-layered-video-2020",
    title: "Holly Gibbons，2020年8月19日，Video",
    where: "https://www.layered-nylons.com/models/holly-gibbons/",
    missing: "卡片写着 Video，点进去仍是模特页；View Full Set 去到 /join。没有公开的官方嵌入。",
  },
  {
    id: "holly-layered-2026-12-16",
    title: "Holly Gibbons，2026年12月16日，Video",
    where: "https://www.layered-nylons.com/ 首页卡片，链到 https://www.layered-nylons.com/models/holly-gibbons/",
    missing: "模特页没有播放器。View Full Set 去到 /join。没有公开的官方嵌入。",
  },
  {
    id: "chloe-ot-2025-12-05",
    title: "Chloe Toy，2025年12月5日，Video",
    where: "https://www.onlytease.com/models/chloe-toy/",
    missing: "模特页没有播放器。View Full Set 去到 /join。没有公开的官方嵌入。",
  },
  {
    id: "natalia-silk-2026-04-12",
    title: "Natalia Forrest，2026年4月12日，Video",
    where: "https://www.onlysilkandsatin.com/models/natalia-forrest/",
    missing: "模特页没有播放器。View Full Set 去到 /join。没有公开的官方嵌入。",
  },
  {
    id: "honour-sec-2024-07-03",
    title: "Honour May，2024年7月3日，Video",
    where: "https://www.only-secretaries.com/models/honour-may/",
    missing: "模特页没有播放器。View Full Set 去到 /join。没有公开的官方嵌入。",
  },
  {
    id: "onlytease-wp-embed",
    title: "OnlyTease 首页的 WordPress 官方嵌入",
    where: "https://www.onlytease.com/wp-json/oembed/1.0/embed 给出的 iframe，地址 https://www.onlytease.com/embed/",
    missing: "这是整页嵌入，不是一套完整视频。嵌入页里唯一的视频是首页短片 ot-tour.mp4，直接文件，此前抽帧有白过膝袜，时长也不是完整套组。",
  },
];

function assertRecord(item: OfficialEmbed) {
  if (!item.rights_basis.trim()) {
    throw new Error(`empty rights_basis: ${item.id}`);
  }
  if (!item.embedUrl.startsWith("https://www.youtube.com/embed/")) {
    throw new Error(`embed is not the official iframe: ${item.id}`);
  }
  if (/\.mp4|\.mov|\.m3u8/i.test(item.embedUrl)) {
    throw new Error(`direct media link: ${item.id}`);
  }
}

for (const item of officialEmbeds) assertRecord(item);
for (const item of rejectedEmbeds) {
  if (!item.missing.trim()) throw new Error(`rejected item missing evidence: ${item.id}`);
}

export function embedsForStudio(slug: string) {
  return officialEmbeds.filter((item) => item.studio === slug);
}
