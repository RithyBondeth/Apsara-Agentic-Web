import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Apsara Agentic: your coding agent, inside your repo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [headingFont, bodyFont, sprite, head] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/Ubuntu-Bold.ttf")),
    readFile(join(process.cwd(), "app/fonts/Ubuntu-Regular.ttf")),
    readFile(join(process.cwd(), "public/assets/brand/mascot.png")),
    readFile(join(process.cwd(), "public/assets/brand/logo-mark.png")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#12151e",
          color: "#f3efe7",
          padding: "48px 64px",
          fontFamily: "Body",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #293246",
            paddingBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* Native image elements are required by ImageResponse. */}
            <img
              src={`data:image/png;base64,${head.toString("base64")}`}
              alt="Apsara Agentic logo"
              width={60}
              height={60}
            />
            <span
              style={{ fontFamily: "Heading", color: "#edc78b", fontSize: 20 }}
            >
              Apsara Agentic
            </span>
          </div>
          <svg width={48} height={50} viewBox="0 0 80 84" fill="none">
            <path
              d="M40 61C25 44 29 25 40 8C51 25 55 44 40 61ZM40 61C20 58 11 43 10 26C29 29 40 43 40 61ZM40 61C60 58 69 43 70 26C51 29 40 43 40 61ZM23 73H57M30 78H50"
              stroke="#edc78b"
              strokeWidth={1.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ color: "#9ba5b9", fontSize: 18 }}>
            Desktop & terminal
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
          <div
            style={{ display: "flex", flexDirection: "column", width: "54%" }}
          >
            <span style={{ fontFamily: "Heading", fontSize: 64 }}>Your local-first</span>
            <span
              style={{
                fontFamily: "Heading",
                color: "#edc78b",
                fontSize: 64,
                lineHeight: 1.05,
              }}
            >
              coding agent.
            </span>
            <span style={{ color: "#9ba5b9", fontSize: 22, marginTop: 24 }}>
              Connect your model. Review changes in your workspace.
            </span>
          </div>
          {/* ImageResponse requires a native image element for embedded artwork. */}
          <img
            src={`data:image/png;base64,${sprite.toString("base64")}`}
            alt="Apsara dancer in pixel art"
            width={244}
            height={327}
            style={{ marginLeft: 78 }}
          />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#edc78b",
            borderTop: "1px solid #293246",
            paddingTop: 22,
            fontSize: 20,
          }}
        >
          <span>$</span>
          <span>cd your-project &amp;&amp; apsara</span>
          <span>_</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Heading", data: headingFont, weight: 400, style: "normal" },
        { name: "Body", data: bodyFont, weight: 400, style: "normal" },
      ],
    },
  );
}
