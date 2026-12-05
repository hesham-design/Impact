import { ImageResponse } from "next/og";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "@/components/logo-path";
import { site } from "@/content/site";

export const alt = `${site.name}: Strategy. Execution. Impact.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}"><path fill="#FFFFFF" fill-rule="evenodd" d="${WORDMARK_PATH}"/></svg>`;
const logo = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B1F3A", padding: "72px 80px", color: "#FFFFFF" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", alignSelf: "flex-start" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={266} height={80} alt="" />
          <div style={{ fontSize: 22, letterSpacing: 13, marginTop: 12, marginRight: -13 }}>ADVISORY</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, display: "flex" }}>
            Strategy. Execution.&nbsp;<span style={{ color: "#9CC3E8" }}>Impact.</span>
          </div>
          <div style={{ fontSize: 30, color: "#C9D6E5", marginTop: 24 }}>We advise and execute. Manama · Jeddah · Cairo</div>
        </div>
      </div>
    ),
    size,
  );
}
