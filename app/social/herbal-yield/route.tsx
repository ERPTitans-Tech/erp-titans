import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// LinkedIn feed image (1200×1200) for the herbal products manufacturer case study.
// Real photography (Unsplash License) + the official ERP Titans logo from /public.

export const runtime = "nodejs";

const W = 1200;
const H = 1200;
const PHOTO = "https://images.unsplash.com/photo-1545840716-c82e9eec6930?fit=crop&crop=entropy&q=82&fm=jpg&w=1140&h=1800";
const NAVY = "#0B2E6B";
const BLUE = "#1D6FE0";

async function dataUri(url: string, type: string) {
  try {
    const r = await fetch(url, { cache: "force-cache" });
    if (!r.ok) return null;
    return `data:${type};base64,${Buffer.from(await r.arrayBuffer()).toString("base64")}`;
  } catch {
    return null;
  }
}

const icon = (paths: string) => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {paths.split("|").map((d, i) => (
      <path key={i} d={d} />
    ))}
  </svg>
);

const features = [
  { t: "Batch Yield", s: "Planned vs actual", d: "M3 3v18h18|M7 16v-3|M11 16V9|M15 16v-5|M19 16V6" },
  { t: "Scrap & Wastage", s: "Tracked at source", d: "M3 6h18|M8 6V4h8v2|M19 6l-1 14H6L5 6|M10 11v6|M14 11v6" },
  { t: "Standard vs Actual", s: "Product cost", d: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z|M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6|M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" },
  { t: "Product Profitability", s: "Margin by product", d: "M8 21h8|M12 17v4|M7 4h10v5a5 5 0 0 1-10 0V4z|M17 5h3v2a3 3 0 0 1-3 3|M7 5H4v2a3 3 0 0 0 3 3" },
];

export async function GET() {
  const logo = await readFile(path.join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const photo = await dataUri(PHOTO, "image/jpeg");

  const fonts: { name: string; data: ArrayBuffer; weight: 400 | 600 | 800; style: "normal" }[] = [];
  for (const w of [400, 600, 800] as const) {
    try {
      const f = await fetch(`https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-${w}-normal.woff`, { cache: "force-cache" });
      if (f.ok) fonts.push({ name: "Inter", data: await f.arrayBuffer(), weight: w, style: "normal" });
    } catch {}
  }

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", position: "relative", fontFamily: "Inter, sans-serif", background: "#F4F7FB" }}>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" width={760} height={H} style={{ position: "absolute", top: 0, left: 440, width: 760, height: H, objectFit: "cover" }} />
        )}
        {/* the photo melts into the light panel on the left */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 440,
            width: 380,
            height: H,
            display: "flex",
            background: "linear-gradient(90deg, #F4F7FB 0%, rgba(244,247,251,0.85) 35%, rgba(244,247,251,0) 100%)",
          }}
        />

        {/* logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="ERP Titans" width={250} height={206} style={{ position: "absolute", top: 54, left: 60 }} />

        {/* headline */}
        <div style={{ position: "absolute", top: 320, left: 64, width: 640, display: "flex", flexDirection: "column", color: NAVY }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, lineHeight: 1.04, letterSpacing: -3 }}>How much did</div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, lineHeight: 1.04, letterSpacing: -3 }}>that batch</div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, lineHeight: 1.04, letterSpacing: -3 }}>
            <span style={{ color: BLUE }}>actually</span>
            <span style={{ marginLeft: 22 }}>yield?</span>
          </div>
        </div>

        {/* feature strip */}
        <div
          style={{
            position: "absolute",
            top: 712,
            left: 60,
            right: 60,
            height: 200,
            display: "flex",
            background: "rgba(255,255,255,0.97)",
            borderRadius: 28,
            boxShadow: "0 18px 50px rgba(11,46,107,0.16)",
          }}
        >
          {features.map((f, i) => (
            <div
              key={f.t}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                borderLeft: i ? "2px solid #E2E8F0" : "none",
                margin: "28px 0",
              }}
            >
              {icon(f.d)}
              <div style={{ display: "flex", marginTop: 14, fontSize: 27, fontWeight: 600, color: NAVY }}>{f.t}</div>
              <div style={{ display: "flex", marginTop: 4, fontSize: 22, color: "#475569" }}>{f.s}</div>
            </div>
          ))}
        </div>

        {/* navy wave footer */}
        <svg width={W} height={290} viewBox={`0 0 ${W} 290`} style={{ position: "absolute", left: 0, bottom: 0 }}>
          <path d={`M0 40 C 300 0, 620 30, 860 120 S 1120 260, ${W} 250 L ${W} 290 L 0 290 Z`} fill={NAVY} />
        </svg>
        <div style={{ position: "absolute", left: 64, bottom: 66, display: "flex", flexDirection: "column", color: "white" }}>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 400, lineHeight: 1.1 }}>Smarter insights.</div>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 800, lineHeight: 1.1 }}>Stronger decisions.</div>
        </div>
        <div style={{ position: "absolute", right: 64, bottom: 34, display: "flex", fontSize: 24, fontWeight: 600, color: "#BFDBFE" }}>erptitans.com</div>
      </div>
    ),
    {
      width: W,
      height: H,
      ...(fonts.length ? { fonts } : {}),
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    }
  );
}
