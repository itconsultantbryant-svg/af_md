import { articles } from "@/lib/data/blog";
import { launchedProducts } from "@/lib/data/products";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

type ChangeFrequency = "weekly" | "monthly" | "yearly";

interface SitemapEntry {
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
  lastModified?: Date;
  images?: string[];
}

const pages: SitemapEntry[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  {
    path: "/products",
    priority: 0.9,
    changeFrequency: "weekly",
    images: launchedProducts.map((product) => absoluteUrl(product.logo)),
  },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
  { path: "/training", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
];

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderEntry(entry: {
  url: string;
  lastModified: Date;
  changeFrequency: ChangeFrequency;
  priority: number;
  images?: string[];
}) {
  const lines = [
    "<url>",
    `<loc>${escapeXml(entry.url)}</loc>`,
    `<lastmod>${entry.lastModified.toISOString()}</lastmod>`,
    `<changefreq>${entry.changeFrequency}</changefreq>`,
    `<priority>${entry.priority}</priority>`,
  ];

  for (const image of entry.images ?? []) {
    lines.push(
      "<image:image>",
      `<image:loc>${escapeXml(image)}</image:loc>`,
      "</image:image>"
    );
  }

  lines.push("</url>");
  return lines.join("\n");
}

export function GET() {
  const now = new Date();

  const staticEntries = pages.map((page) =>
    renderEntry({
      url: `${SITE_URL}${page.path}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      images: page.images,
    })
  );

  const blogEntries = articles.map((article) => {
    const published = new Date(article.date);
    return renderEntry({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: Number.isNaN(published.getTime()) ? now : published,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [absoluteUrl("/og-image.png")],
    });
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...staticEntries,
    ...blogEntries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
