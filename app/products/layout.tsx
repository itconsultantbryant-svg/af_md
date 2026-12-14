import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore AfriMind's launched technology products: CareerScope, Novixa AI, and Market Junction — live platforms built for education, business operations, and e-commerce.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
