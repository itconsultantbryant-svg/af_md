import type { Metadata } from "next";
import {
  BreadcrumbJsonLd,
  FaqJsonLd,
  ProductsJsonLd,
} from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description:
    "Explore AfriMind's launched technology products: CareerScope, Novixa AI, and Market Junction — live platforms built for education, business operations, and e-commerce.",
  path: "/products",
  keywords: [
    "AfriMind products",
    "CareerScope",
    "Novixa AI",
    "Market Junction",
    "career guidance platform Liberia",
    "AI business operations platform",
    "e-commerce marketplace Liberia",
    "AI shopping assistant",
  ],
});

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ProductsJsonLd />
      <FaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />
      {children}
    </>
  );
}
