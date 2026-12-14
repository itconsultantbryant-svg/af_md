import type { Metadata } from "next";
import { ContactPageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with AfriMind Tech&AI Consulting Agency. Free consultation for AI development, consulting, and training. Based in Monrovia, Liberia.",
  path: "/contact",
  keywords: [
    "contact AfriMind",
    "AI consultant Monrovia",
    "hire AI developers Africa",
    "AI agency contact Liberia",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ContactPageJsonLd />
      {children}
    </>
  );
}
