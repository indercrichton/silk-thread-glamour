import { officialEmbeds, storeOfficialEmbed, type OfficialEmbed } from "./official-embeds.ts";

const sample: OfficialEmbed = {
  id: "sample",
  title: "样例整场",
  studio: "example",
  content_type: "adult_scene",
  performers: { female: "Adult Woman", male: "Adult Man" },
  channelName: "Example",
  channelUrl: "https://www.pornhub.com/channels/example",
  watchUrl: "https://www.pornhub.com/view_video.php?viewkey=abc",
  embedUrl: "https://www.pornhub.com/embed/abc",
  corroboration: "片商官网指向该频道。",
  rights_basis: "片商官方频道。",
  caption: "样例",
  duration: "20:00",
  durationSeconds: 1200,
  poster: "/scenes/example.jpg",
  age_gate_type: "click_confirm",
  verifiedOn: "2026-12-16",
};

const bucket: OfficialEmbed[] = [];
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

let titleBlocked = false;
try {
  storeOfficialEmbed({ ...sample, id: "qa", title: "Live Q&A With Someone" }, []);
} catch (error) {
  titleBlocked = error instanceof Error && error.message === "title is not a complete adult scene";
}
if (!titleBlocked) {
  console.error("banned title was stored");
  process.exit(1);
}

let loginBlocked = false;
try {
  storeOfficialEmbed({ ...sample, id: "login", age_gate_type: "login_required" }, []);
} catch (error) {
  loginBlocked = error instanceof Error && error.message.includes("login_required");
}
if (!loginBlocked) {
  console.error("login_required was stored");
  process.exit(1);
}

for (const item of officialEmbeds) {
  if (item.content_type !== "adult_scene" || !item.rights_basis.trim()) {
    console.error("stored record failed schema", item.id);
    process.exit(1);
  }
}

console.log(`empty rights_basis blocked; ${officialEmbeds.length} stored records kept`);
