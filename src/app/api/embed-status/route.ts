import { officialEmbeds } from "@/data/official-embeds";

const officialIframe = [
  /^https:\/\/www\.pornhub\.com\/embed\/[a-z0-9]+$/i,
  /^https:\/\/www\.xvideos\.com\/embedframe\/[a-z0-9]+$/i,
  /^https:\/\/spankbang\.com\/[a-z0-9]+\/embed\/?$/i,
];

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const item = officialEmbeds.find((entry) => entry.id === id);
  if (!item || item.content_type !== "adult_scene" || !item.rights_basis.trim()) {
    return Response.json({ ok: false, reason: "rights" });
  }
  if (!item.performers.female.trim() || !item.performers.male.trim()) {
    return Response.json({ ok: false, reason: "performers" });
  }
  if (item.age_gate_type === "login_required" || item.age_gate_type === "id_verification") {
    return Response.json({ ok: false, reason: item.age_gate_type });
  }
  if (!officialIframe.some((pattern) => pattern.test(item.embedUrl))) {
    return Response.json({ ok: false, reason: "embed" });
  }
  return Response.json({
    ok: true,
    title: item.title,
    age_gate_type: item.age_gate_type,
  });
}
