import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Explore AfriMind Tech&AI Consulting Agency's case studies and projects across healthcare, government, finance, education, and NGOs in Africa.",
  path: "/portfolio",
  keywords: [
    "AI portfolio Africa",
    "AI case studies Liberia",
    "health information system Liberia",
    "government AI projects Africa",
  ],
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
