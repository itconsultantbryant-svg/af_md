import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Learn about AfriMind Tech&AI Consulting Agency — Africa's premier AI agency headquartered in Monrovia, Liberia. Our mission, team, and story.",
  path: "/about",
  keywords: [
    "AfriMind about",
    "AI company Liberia",
    "AI agency Monrovia",
    "Samson Bryant AfriMind",
  ],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
