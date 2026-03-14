import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at top left, rgba(165,75,42,0.18), transparent 26%), radial-gradient(circle at top right, rgba(39,70,58,0.16), transparent 22%), linear-gradient(180deg, #f6eddc 0%, #efe3cf 100%)",
          color: "#142015",
          fontFamily: '"Noto Sans JP", sans-serif',
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            borderRadius: 34,
            border: "1px solid rgba(20,32,21,0.10)",
            background:
              "linear-gradient(145deg, rgba(255,252,247,0.96), rgba(247,238,225,0.92))",
            boxShadow: "0 34px 78px -46px rgba(46,33,18,0.28)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 44,
            borderRadius: 26,
            border: "1px solid rgba(165,75,42,0.10)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            display: "flex",
            padding: "68px 78px",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              color: "#a54b2a",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 62,
                height: 1,
                background: "currentColor",
                opacity: 0.5,
              }}
            />
            Fixed Cost Editorial
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              maxWidth: 920,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 14,
              }}
            >
              {["固定費削減", "クレジットカード", "支払い導線"].map((label) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px 18px",
                    borderRadius: 999,
                    background: "rgba(165,75,42,0.08)",
                    color: "#a54b2a",
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 76,
                lineHeight: 1.12,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#142015",
              }}
            >
              <span>固定費は、我慢ではなく</span>
              <span>設計で減らす。</span>
            </div>

            <div
              style={{
                display: "flex",
                maxWidth: 900,
                color: "#3b4a3d",
                fontSize: 29,
                lineHeight: 1.65,
                fontWeight: 500,
              }}
            >
              スマホ代、サブスク、クレカ、支払い方法。
              生活レベルを落とさずに毎月のお金を残すための実践情報を整理するサイト。
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  color: "#5a675c",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                KOTEIHI ZERO
              </div>
              <div
                style={{
                  fontSize: 38,
                  color: "#142015",
                  fontWeight: 800,
                }}
              >
                固定費ゼロ研究所
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 999,
                background: "#142015",
                color: "#fff6ea",
                padding: "16px 28px",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              おすすめランキングあり
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
