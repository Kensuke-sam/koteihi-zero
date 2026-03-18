import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "固定費ゼロ研究所";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background:
            "linear-gradient(135deg, #f2e8d9 0%, #efe2cf 48%, #ead8c0 100%)",
          color: "#142015",
          fontFamily: '"Noto Sans JP", sans-serif',
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at top left, rgba(165,75,42,0.14), transparent 28%), radial-gradient(circle at top right, rgba(39,70,58,0.14), transparent 24%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 24,
            border: "1px solid rgba(165,75,42,0.10)",
            borderRadius: 36,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "56px 64px",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 52,
                height: 52,
                borderRadius: 999,
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(165,75,42,0.12)",
                border: "1px solid rgba(165,75,42,0.18)",
                color: "#a54b2a",
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              ¥
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#a54b2a",
                }}
              >
                Fixed Cost Editorial
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 18,
                  color: "#3b4a3d",
                }}
              >
                固定費を減らしてお金を増やす研究所
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              maxWidth: 900,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 72,
                lineHeight: 1.15,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#142015",
                whiteSpace: "pre-wrap",
              }}
            >
              固定費は、{"\n"}我慢ではなく{"\n"}設計で減らす。
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 28,
                lineHeight: 1.6,
                color: "#3b4a3d",
                maxWidth: 980,
              }}
            >
              通信費・電気ガス・保険・クレジットカードの見直しを、
              煽りではなく実務ベースで整理するメディア。
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            {["固定費削減", "通信費", "保険", "クレジットカード"].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 20px",
                  borderRadius: 999,
                  border: "1px solid rgba(20,32,21,0.10)",
                  background: "rgba(255,250,242,0.72)",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#263428",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
