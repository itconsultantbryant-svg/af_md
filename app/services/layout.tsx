import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "AI development, strategy consulting, healthcare AI, data analytics, training, and SaaS products — built for African organizations.",
  path: "/services",
  keywords: [
    "AI development Africa",
    "AI consulting Liberia",
    "AI strategy consulting",
    "healthcare AI Africa",
    "data analytics services Africa",
    "AI training workshops",
  ],
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
