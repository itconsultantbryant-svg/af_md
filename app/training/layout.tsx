import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Training",
  description:
    "AI training programs and workshops for businesses, executives, and technical teams across Africa. Online, in-person, and corporate formats.",
  path: "/training",
  keywords: [
    "AI training Africa",
    "AI workshops Liberia",
    "corporate AI training",
    "AI courses Monrovia",
  ],
});

export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
