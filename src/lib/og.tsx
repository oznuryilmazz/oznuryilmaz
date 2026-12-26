import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getCopy, type Lang } from "@/i18n";

/** The picture shown when the page is shared. */
const size = { width: 1200, height: 630 };

export async function shareImage(lang: Lang) {
  const { meta } = getCopy(lang);
  const avatar = await readFile(join(process.cwd(), "public/images/45763003.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#ffd866",
          color: "#1c0d18",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 168, fontWeight: 800, letterSpacing: -8, lineHeight: 0.95 }}>
            <span>Öznur</span>
            <span>Yılmaz</span>
          </div>
          <img src={`data:image/png;base64,${avatar}`} width={340} height={340} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 44, lineHeight: 1.3 }}>
          <span>{meta.ogRole}</span>
          <span style={{ fontSize: 32 }}>{meta.ogLine}</span>
        </div>
      </div>
    ),
    size
  );
}
