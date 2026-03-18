import { ImageResponse } from "next/og";
import { categories, getCategoryBySlug } from "@/lib/categories";
import { posts } from "@/lib/posts";

export const alt = "固定費ゼロ研究所";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return categories
    .filter((c) => c.slug !== "all")
    .map((c) => ({ slug: c.slug }));
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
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

  const categoryPosts = posts.filter((p) => p.category === category.label);
  const articleCount = categoryPosts.length;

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
              "radial-gradient(circle at top right, rgba(39,70,58,0.16), transparent 32%), radial-gradient(circle at bottom left, rgba(165,75,42,0.12), transparent 28%)",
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
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#a54b2a",
              }}
            >
              Fixed Cost Editorial
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              maxWidth: 900,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 700,
                color: "#27463a",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Topic Hub
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 64,
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#142015",
              }}
            >
              {category.label}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                lineHeight: 1.6,
                color: "#3b4a3d",
                maxWidth: 800,
              }}
            >
              {category.description}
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
                padding: "10px 24px",
                borderRadius: 999,
                background: "rgba(39,70,58,0.12)",
                border: "1px solid rgba(39,70,58,0.18)",
                fontSize: 20,
                fontWeight: 700,
                color: "#27463a",
              }}
            >
              {articleCount}本の記事
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 24px",
                borderRadius: 999,
                border: "1px solid rgba(20,32,21,0.10)",
                background: "rgba(255,250,242,0.72)",
                fontSize: 20,
                fontWeight: 700,
                color: "#263428",
              }}
            >
              固定費ゼロ研究所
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
