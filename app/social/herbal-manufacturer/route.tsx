import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Social image for the herbal products manufacturer case study.
//   /social/herbal-manufacturer            → 1200×1200 (LinkedIn feed post)
//   /social/herbal-manufacturer?size=wide  → 1200×630  (link preview / og:image)
// Real photography (Unsplash License: free for commercial use) with the ERP Titans logo.

export const runtime = "nodejs";

const PHOTO = "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?fit=crop&crop=entropy&q=82&fm=jpg";

export async function GET(req: Request) {
  const wide = new URL(req.url).searchParams.get("size") === "wide";
  const W = 1200;
  const H = wide ? 630 : 1200;

  const logo = await readFile(path.join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  // download the photo on the server and inline it, so rendering never depends on a second fetch
  let photoSrc: string | null = null;
  let photoErr = "";
  try {
    const r = await fetch(`${PHOTO}&w=${W * 2}&h=${H * 2}`, { cache: "force-cache" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    photoSrc = `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch (e) {
    photoErr = String(e);
  }

  // Inter for the headline (satori needs woff/ttf, not woff2); falls back to the default font
  const fonts: { name: string; data: ArrayBuffer; weight: 400 | 600 | 800; style: "normal" }[] = [];
  for (const w of [400, 600, 800] as const) {
    try {
      const f = await fetch(`https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-${w}-normal.woff`, { cache: "force-cache" });
      if (f.ok) fonts.push({ name: "Inter", data: await f.arrayBuffer(), weight: w, style: "normal" });
    } catch {}
  }

  // plain-text health check: /social/herbal-manufacturer?check=1
  if (new URL(req.url).searchParams.get("check") === "1") {
    return new Response(`photo: ${photoSrc ? "ok " + Math.round((photoSrc.length * 3) / 4 / 1024) + " KB" : "failed " + photoErr}\nlogo: ${logo.length} bytes`, {
      headers: { "Content-Type": "text/plain" },
    });
  }

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Inter, sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photoSrc ? (
          <img
            src={photoSrc}
            alt=""
            width={W}
            height={H}
            style={{ position: "absolute", top: 0, left: 0, width: W, height: H, objectFit: "cover" }}
          />
        ) : (
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(135deg, #003D82 0%, #0A4FA3 60%, #16A34A 100%)" }} />
        )}
        {/* soft fade so the text stays readable without hiding the photo */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: wide ? 360 : 560,
            display: "flex",
            background: "linear-gradient(180deg, rgba(0,32,72,0) 0%, rgba(0,32,72,0.55) 45%, rgba(0,32,72,0.88) 100%)",
          }}
        />

        {/* logo tile */}
        <div
          style={{
            position: "absolute",
            top: wide ? 36 : 56,
            left: wide ? 40 : 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.96)",
            borderRadius: 28,
            padding: wide ? "14px 22px" : "20px 30px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="ERP Titans" width={wide ? 96 : 140} height={wide ? 79 : 115} />
        </div>

        {/* title block */}
        <div
          style={{
            position: "absolute",
            left: wide ? 40 : 56,
            right: wide ? 40 : 56,
            bottom: wide ? 36 : 64,
            display: "flex",
            flexDirection: "column",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              alignItems: "center",
              background: "#16A34A",
              borderRadius: 999,
              padding: wide ? "6px 16px" : "10px 22px",
              fontSize: wide ? 18 : 26,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            ODOO CASE STUDY
          </div>
          <div style={{ display: "flex", marginTop: wide ? 14 : 24, fontSize: wide ? 56 : 84, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>
            From raw herb to product profit
          </div>
          <div style={{ display: "flex", marginTop: wide ? 10 : 18, fontSize: wide ? 24 : 34, fontWeight: 600, color: "#DBEAFE" }}>
            Herbal products manufacturing · erptitans.com
          </div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      ...(fonts.length ? { fonts } : {}),
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    }
  );

  // /social/herbal-manufacturer?check=render → confirms the PNG renders and reports its size
  if (new URL(req.url).searchParams.get("check") === "render") {
    try {
      const bytes = (await image.arrayBuffer()).byteLength;
      return new Response(`render: ok ${Math.round(bytes / 1024)} KB, ${W}x${H}, photo ${photoSrc ? "included" : "missing"}`, { headers: { "Content-Type": "text/plain" } });
    } catch (e) {
      return new Response(`render: failed ${String(e)}`, { headers: { "Content-Type": "text/plain" } });
    }
  }
  return image;
}
