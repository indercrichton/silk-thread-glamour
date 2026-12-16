export type AgeGateType = "none" | "click_confirm" | "login_required" | "id_verification";

export type OfficialEmbed = {
  id: string;
  title: string;
  studio: string;
  content_type: "adult_scene";
  performers: { female: string; male: string };
  channelName: string;
  channelUrl: string;
  watchUrl: string;
  embedUrl: string;
  corroboration: string;
  /** Authorization basis. Must be non-empty or the record is refused. */
  rights_basis: string;
  caption: string;
  duration: string;
  durationSeconds: number;
  poster: string;
  age_gate_type: AgeGateType;
  verifiedOn: string;
};

const bannedTitle = /q\s*&?\s*a|interview|behind the scenes|trailer|teaser|\bclips?\b|\blive\b|recap|podcast/i;
const youthfulTitle = /school|teen|cheer|babysit|lolita|underage|preteen/i;

const officialIframe = [
  /^https:\/\/www\.pornhub\.com\/embed\/[a-z0-9]+$/i,
  /^https:\/\/www\.xvideos\.com\/embedframe\/[a-z0-9]+$/i,
  /^https:\/\/spankbang\.com\/[a-z0-9]+\/embed\/?$/i,
];

export function storeOfficialEmbed(item: OfficialEmbed, into: OfficialEmbed[]) {
  if (item.content_type !== "adult_scene") {
    throw new Error("content_type must be adult_scene");
  }
  if (!item.performers?.female?.trim() || !item.performers?.male?.trim()) {
    throw new Error("performers must name the woman and the man");
  }
  if (bannedTitle.test(item.title) || youthfulTitle.test(item.title)) {
    throw new Error("title is not a complete adult scene");
  }
  if (!item.rights_basis || !item.rights_basis.trim()) {
    throw new Error("rights_basis is required");
  }
  if (!Number.isFinite(item.durationSeconds) || item.durationSeconds < 600) {
    throw new Error("scene is shorter than 10 minutes");
  }
  if (item.age_gate_type === "login_required" || item.age_gate_type === "id_verification") {
    throw new Error(`age gate blocks this batch: ${item.age_gate_type}`);
  }
  if (!officialIframe.some((pattern) => pattern.test(item.embedUrl))) {
    throw new Error("embed is not an official iframe");
  }
  if (/\.mp4|\.mov|\.m3u8/i.test(item.embedUrl)) {
    throw new Error("direct media link");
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

export const officialEmbeds: OfficialEmbed[] = [
  {
    id: "brazzers-jessica-sodi-scott-nails",
    title: "Naughty Jessica Sodi Waits Until Her Controlling Hubby Leaves Then Rewards The Repairman",
    studio: "Brazzers",
    content_type: "adult_scene",
    performers: { female: "Jessica Sodi", male: "Scott Nails" },
    channelName: "Brazzers",
    channelUrl: "https://www.xvideos.com/brazzers",
    watchUrl:
      "https://www.xvideos.com/video.olvtttv68f5/brazzers_-_naughty_jessica_sodi_waits_until_her_controlling_hubby_leaves_then_rewards_the_repairman",
    embedUrl: "https://www.xvideos.com/embedframe/olvtttv68f5",
    corroboration:
      "XVideos 官方频道排行里的 Brazzers 频道。频道页有名为 brazzers.com official gallery 的相册。这条片列在该频道下。",
    rights_basis:
      "上传者是 XVideos 上的 Brazzers 官方频道 https://www.xvideos.com/brazzers ，频道相册写明 brazzers.com。播放用 XVideos 官方嵌入 embedframe/olvtttv68f5，不下载文件。Jessica Sodi 生于 1998-03-06（Wikidata Q125166719），Scott Nails 生于 1982-04-29（IMDb nm1256007）。核对日期 2026-12-16。",
    caption: "Brazzers 官方频道上的完整一场。时长 10:41。不自动播放。",
    duration: "10:41",
    durationSeconds: 641,
    poster: "/scenes/jessica-sodi.jpg",
    age_gate_type: "none",
    verifiedOn: "2026-12-16",
  },
  {
    id: "naughty-briana-moon-ryan-mclane",
    title: "Thick Briana Moon fucks the neighbor's stiff cock",
    studio: "Naughty America",
    content_type: "adult_scene",
    performers: { female: "Briana Moon", male: "Ryan McLane" },
    channelName: "Naughty America",
    channelUrl: "https://www.xvideos.com/naughty-america",
    watchUrl: "https://www.xvideos.com/video.olhdpdt1a02/thick_briana_moon_fucks_the_neighbor_s_stiff_cock",
    embedUrl: "https://www.xvideos.com/embedframe/olhdpdt1a02",
    corroboration:
      "XVideos 官方频道排行里的 Naughty America 频道。频道页链到 natour.naughtyamerica.com。这条片列在该频道下。",
    rights_basis:
      "上传者是 XVideos 上的 Naughty America 官方频道 https://www.xvideos.com/naughty-america ，频道页指向 naughtyamerica.com 的导览域。播放用 XVideos 官方嵌入 embedframe/olhdpdt1a02，不下载文件。Briana Moon 生于 1996-12-25（IMDb nm8860101，亦名 Briana Banderas），Ryan McLane 生于 1982-09-24（IMDb nm3692318）。核对日期 2026-12-16。",
    caption: "Naughty America 官方频道上的完整一场。时长 18:44。不自动播放。",
    duration: "18:44",
    durationSeconds: 1124,
    poster: "/scenes/briana-moon.jpg",
    age_gate_type: "none",
    verifiedOn: "2026-12-16",
  },
  {
    id: "naughty-lolly-dames-kaby-snow",
    title: "Sexy wife Lolly Dames is feelin hot and horny while her husband's away, its time she comes out and plays",
    studio: "Naughty America",
    content_type: "adult_scene",
    performers: { female: "Lolly Dames", male: "Kaby Snow" },
    channelName: "Naughty America",
    channelUrl: "https://www.xvideos.com/naughty-america",
    watchUrl:
      "https://www.xvideos.com/video.olhdpca27ad/sexy_wife_lolly_dames_is_feelin_hot_and_horny_while_her_husband_s_away_its_time_she_comes_out_and_plays",
    embedUrl: "https://www.xvideos.com/embedframe/olhdpca27ad",
    corroboration:
      "XVideos 官方频道排行里的 Naughty America 频道。频道页链到 natour.naughtyamerica.com。这条片列在该频道下。",
    rights_basis:
      "上传者是 XVideos 上的 Naughty America 官方频道 https://www.xvideos.com/naughty-america ，频道页指向 naughtyamerica.com 的导览域。播放用 XVideos 官方嵌入 embedframe/olhdpca27ad，不下载文件。Lolly Dames 生于 1987-11-01（IMDb nm12480431），Kaby Snow 生于 1994-03-02（多份成人资料库一致，男演员）。核对日期 2026-12-16。",
    caption: "Naughty America 官方频道上的完整一场。时长 17:39。不自动播放。",
    duration: "17:39",
    durationSeconds: 1059,
    poster: "/scenes/lolly-dames.jpg",
    age_gate_type: "none",
    verifiedOn: "2026-12-16",
  },
];

export const rejectedEmbeds: RejectedEmbed[] = [
  {
    id: "chloe-toy-live-qa",
    title: "Live Q&A With Chloe Toy",
    where: "https://www.youtube.com/watch?v=m7LaqhMAj6U",
    missing: "内容类型不对：这是直播问答，不是男女整场。另外官方嵌入点了也不播放，currentTime 停在 0。核对日期 2026-12-16。",
  },
  {
    id: "honour-may-live-qa",
    title: "Live Q&A with Honour May",
    where: "https://www.youtube.com/watch?v=bZcXDG6RkeQ",
    missing: "内容类型不对：这是直播问答，不是男女整场。另外官方嵌入点了也不播放，currentTime 停在 0。核对日期 2026-12-16。",
  },
  {
    id: "natalia-forrest-live-qa",
    title: "Live Q&A With Natalia Forrest",
    where: "https://www.youtube.com/watch?v=zfTi2l_Tnyg",
    missing: "内容类型不对：这是直播问答，不是男女整场。另外官方嵌入点了也不播放，currentTime 停在 0。核对日期 2026-12-16。",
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

for (const item of officialEmbeds) {
  const check: OfficialEmbed[] = [];
  storeOfficialEmbed(item, check);
}
for (const item of rejectedEmbeds) {
  if (!item.missing.trim()) throw new Error(`rejected item missing evidence: ${item.id}`);
}

export function embedsForStudio(slug: string) {
  return officialEmbeds.filter((item) => item.studio === slug);
}
