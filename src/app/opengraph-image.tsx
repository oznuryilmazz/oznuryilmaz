import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.jobTitle} in Istanbul`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          color: "#0d1b33",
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
          <span>Senior Frontend Developer, Istanbul</span>
          <span style={{ fontSize: 32 }}>React, Next.js, TypeScript, Vue. Open to new roles.</span>
        </div>
      </div>
    ),
    size
  );
}
