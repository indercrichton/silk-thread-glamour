import { officialEmbeds } from "@/data/official-embeds";

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const item = officialEmbeds.find((entry) => entry.id === id);
  if (!item || !item.rights_basis.trim()) {
    return Response.json({ ok: false, reason: "rights" });
  }
  if (!item.embedUrl.startsWith("https://www.youtube.com/embed/")) {
    return Response.json({ ok: false, reason: "embed" });
  }
  try {
    const endpoint = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(item.watchUrl)}`;
    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) return Response.json({ ok: false, reason: "removed" });
    const data = (await res.json()) as { author_name?: string; author_url?: string; title?: string };
    const author = `${data.author_name ?? ""} ${data.author_url ?? ""}`;
    if (!/onlyallsites/i.test(author)) {
      return Response.json({ ok: false, reason: "channel" });
    }
    return Response.json({ ok: true, title: data.title ?? item.title, author: data.author_name ?? "" });
  } catch {
    return Response.json({ ok: false, reason: "removed" });
  }
}
