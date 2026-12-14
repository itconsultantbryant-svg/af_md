import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Insights from Africa's AI frontier — thought leadership on AI adoption, technology, and innovation across the continent.",
  path: "/blog",
  keywords: [
    "AI Africa blog",
    "AI adoption West Africa",
    "technology insights Liberia",
  ],
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
