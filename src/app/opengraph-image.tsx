import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Muhammad Salman Khan — Full-Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const imageBuffer = await readFile(
    path.join(process.cwd(), "public", "poses", "hero_image.png")
  );
  const imageSrc = `data:image/png;base64,${imageBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0c0c0c",
          color: "#f5f2ed",
          padding: "56px 64px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          overflow: "hidden",
        }}
      >
        {/* Subtle frame */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            border: "1px solid rgba(245,242,237,0.12)",
            display: "flex",
          }}
        />

        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 64,
            right: 64,
            height: 1,
            backgroundColor: "rgba(245,242,237,0.16)",
            display: "flex",
          }}
        />

        {/* Soft ambient glow */}
        <div
          style={{
            position: "absolute",
            right: 220,
            top: -40,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background:
              "radial-gradient(circle at center, rgba(214, 186, 140, 0.20) 0%, rgba(214, 186, 140, 0) 72%)",
            display: "flex",
          }}
        />

        {/* Portrait */}
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 24,
            width: 390,
            height: 560,
            display: "flex",
            overflow: "hidden",
          }}
        >
          <img
            src={imageSrc}
            alt=""
            width={390}
            height={560}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
          {/* Blend portrait into background */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(90deg, #0c0c0c 0%, rgba(12,12,12,0.18) 28%, rgba(12,12,12,0.06) 55%, rgba(12,12,12,0.28) 100%)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(180deg, rgba(12,12,12,0.12) 0%, rgba(12,12,12,0.0) 22%, rgba(12,12,12,0.18) 72%, #0c0c0c 100%)",
              display: "flex",
            }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "28px 20px 18px 20px",
          }}
        >
          {/* Top row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 16,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: "rgba(245,242,237,0.62)",
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 9999,
                  backgroundColor: "#d6ba8c",
                  display: "flex",
                }}
              />
              Available for new projects
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 16,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "rgba(245,242,237,0.45)",
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              Portfolio / 2026
            </div>
          </div>

          {/* Main headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              marginBottom: 18,
              maxWidth: 760,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 26,
                letterSpacing: 8,
                textTransform: "uppercase",
                color: "#d6ba8c",
                marginBottom: 24,
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              Muhammad Salman Khan
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 112,
                lineHeight: 0.92,
                letterSpacing: -4,
                color: "#f5f2ed",
              }}
            >
              Meet Salman
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: 112,
                lineHeight: 0.92,
                letterSpacing: -4,
                color: "#f5f2ed",
                marginTop: 8,
              }}
            >
              <span
                style={{
                  color: "#d6ba8c",
                  marginRight: 18,
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontWeight: 300,
                }}
              >
                /
              </span>
              <span style={{ fontStyle: "italic", color: "rgba(245,242,237,0.72)" }}>
                Khan
              </span>
            </div>
          </div>

          {/* Bottom row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              width: "100%",
              gap: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                maxWidth: 620,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 28,
                  lineHeight: 1.3,
                  color: "rgba(245,242,237,0.84)",
                }}
              >
                Full-stack developer building scalable products and premium digital experiences.
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 17,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(245,242,237,0.48)",
                  fontFamily: "Arial, Helvetica, sans-serif",
                }}
              >
                Next.js / React / TypeScript / Node.js / Laravel
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 8,
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 72,
                  height: 1,
                  backgroundColor: "#d6ba8c",
                  marginBottom: 8,
                }}
              />
              <div
                style={{
                  display: "flex",
                  fontSize: 18,
                  letterSpacing: 2,
                  color: "rgba(245,242,237,0.56)",
                }}
              >
                github.com/Salman053
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
