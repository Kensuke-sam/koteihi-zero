import { ImageResponse } from "next/og";
import { getPostBySlug, posts } from "@/lib/posts";

export const alt = "固定費ゼロ研究所";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

const topicColors: Record<string, { bg: string; text: string }> = {
  通信費: { bg: "rgba(39,70,58,0.12)", text: "#27463a" },
  "電力・ガス": { bg: "rgba(165,75,42,0.12)", text: "#a54b2a" },
  クレジットカード: { bg: "rgba(39,70,58,0.12)", text: "#27463a" },
  投資: { bg: "rgba(75,42,165,0.10)", text: "#4b2aa5" },
  サブスク: { bg: "rgba(165,75,42,0.12)", text: "#a54b2a" },
  保険: { bg: "rgba(42,100,165,0.10)", text: "#2a64a5" },
  節約術: { bg: "rgba(39,70,58,0.12)", text: "#27463a" },
  支払い導線: { bg: "rgba(165,75,42,0.12)", text: "#a54b2a" },
};

const defaultColor = { bg: "rgba(39,70,58,0.12)", text: "#27463a" };

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f2e8d9",
            fontSize: 48,
            fontWeight: 800,
            color: "#142015",
          }}
        >
          固定費ゼロ研究所
        </div>
      ),
      { ...size },
    );
  }

  const color = topicColors[post.moneyTopic] ?? defaultColor;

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
              "radial-gradient(circle at top left, rgba(165,75,42,0.14), transparent 28%), radial-gradient(circle at bottom right, rgba(39,70,58,0.14), transparent 24%)",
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
                width: 48,
                height: 48,
                borderRadius: 999,
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(165,75,42,0.12)",
                border: "1px solid rgba(165,75,42,0.18)",
                color: "#a54b2a",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              ¥
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 16,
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
                  fontSize: 16,
                  color: "#3b4a3d",
                }}
              >
                固定費ゼロ研究所
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              maxWidth: 1000,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: post.title.length > 40 ? 44 : 52,
                lineHeight: 1.25,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#142015",
                whiteSpace: "pre-wrap",
              }}
            >
              {post.title}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 22,
                lineHeight: 1.6,
                color: "#3b4a3d",
                maxWidth: 900,
              }}
            >
              {post.excerpt.length > 80
                ? `${post.excerpt.slice(0, 80)}…`
                : post.excerpt}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 20px",
                borderRadius: 999,
                background: color.bg,
                border: `1px solid ${color.text}22`,
                fontSize: 18,
                fontWeight: 700,
                color: color.text,
              }}
            >
              {post.moneyTopic}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(20,32,21,0.10)",
                background: "rgba(255,250,242,0.72)",
                fontSize: 18,
                fontWeight: 700,
                color: "#263428",
              }}
            >
              {post.articleType}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(20,32,21,0.10)",
                background: "rgba(255,250,242,0.72)",
                fontSize: 18,
                fontWeight: 700,
                color: "#263428",
              }}
            >
              {post.category}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
