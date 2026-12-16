import { officialEmbeds, storeOfficialEmbed, type OfficialEmbed } from "./official-embeds.ts";

const bucket: OfficialEmbed[] = [];
const sample: OfficialEmbed = {
  id: "sample",
  title: "样例",
  studio: "onlyallsites",
  model: "chloe-toy",
  channelName: "OnlyAllSites",
  channelUrl: "https://www.youtube.com/onlyallsites",
  watchUrl: "https://www.youtube.com/watch?v=m7LaqhMAj6U",
  embedUrl: "https://www.youtube.com/embed/m7LaqhMAj6U?rel=0",
  corroboration: "官网页脚指向该频道。",
  rights_basis: "片商官方频道。",
  caption: "样例",
  duration: "25:30",
};

let blocked = false;
try {
  storeOfficialEmbed({ ...sample, id: "empty-rights", rights_basis: "   " }, bucket);
} catch (error) {
  blocked = error instanceof Error && error.message === "rights_basis is required";
}

if (!blocked || bucket.length !== 0) {
  console.error("empty rights_basis was stored");
  process.exit(1);
}

for (const item of officialEmbeds) {
  if (!item.rights_basis.trim()) {
    console.error("stored record has empty rights_basis", item.id);
    process.exit(1);
  }
}

console.log(`empty rights_basis blocked; ${officialEmbeds.length} stored records kept`);
