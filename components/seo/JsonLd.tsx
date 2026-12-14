import {
  COMPANY_DESCRIPTION,
  COMPANY_EMAIL,
  COMPANY_FOUNDER,
  COMPANY_LEGAL,
  COMPANY_LOCATION,
  COMPANY_NAME,
  COMPANY_PHONE,
  COMPANY_TAGLINE,
} from "@/lib/brand";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { launchedProducts, productFaqs } from "@/lib/data/products";
import { serviceDetails } from "@/lib/data/services";
import type { Article } from "@/lib/data/blog";

type JsonLdValue = Record<string, unknown>;

/** Renders a JSON-LD script tag. Kept in one place so escaping stays consistent. */
export function JsonLd({ data }: { data: JsonLdValue | JsonLdValue[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

/**
 * Company entity for Google (knowledge panel, maps, contact details).
 * `sameAs` is intentionally omitted: the footer social links are placeholders,
 * and linking generic domains in structured data hurts entity accuracy. Add the
 * real profile URLs here once they exist.
 */
export function OrganizationJsonLd() {
  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: COMPANY_NAME,
    legalName: COMPANY_LEGAL,
    alternateName: ["AfriMind", "AfriMind Tech", "AfriMind AI"],
    url: SITE_URL,
    slogan: COMPANY_TAGLINE,
    description: COMPANY_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon-512.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl("/og-image.png"),
    email: COMPANY_EMAIL,
    telephone: COMPANY_PHONE,
    foundingDate: "2026",
    founder: {
      "@type": "Person",
      name: COMPANY_FOUNDER,
      jobTitle: "Founder & CEO",
    },
    employee: [
      {
        "@type": "Person",
        name: COMPANY_FOUNDER,
        jobTitle: "Founder & CEO",
      },
      {
        "@type": "Person",
        name: "Prosper PS Fallah",
        jobTitle: "Chief Technology Officer",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Monrovia",
      addressRegion: "Montserrado County",
      addressCountry: "LR",
    },
    areaServed: [
      { "@type": "Country", name: "Liberia" },
      { "@type": "Place", name: "West Africa" },
      { "@type": "Place", name: "Africa" },
    ],
    knowsAbout: [
      "Artificial intelligence",
      "AI consulting",
      "Machine learning",
      "Chatbot development",
      "Data analytics",
      "AI training",
      "Software development",
      "Workflow automation",
      "E-commerce platforms",
      "Career guidance technology",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: COMPANY_EMAIL,
        telephone: COMPANY_PHONE,
        areaServed: "Worldwide",
        availableLanguage: ["English", "French"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI and technology services",
      itemListElement: serviceDetails.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description.split(". ").slice(0, 2).join(". "),
        },
      })),
    },
  };

  return <JsonLd data={data} />;
}

/** Site entity, linked to the organization. */
export function WebSiteJsonLd() {
  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: SITE_URL,
    name: COMPANY_NAME,
    description: COMPANY_DESCRIPTION,
    publisher: { "@id": organizationId },
    inLanguage: "en",
  };

  return <JsonLd data={data} />;
}

/** Launched products as an ItemList of software applications. */
export function ProductsJsonLd() {
  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AfriMind launched products",
    description:
      "Live technology products built by AfriMind Tech&AI Consulting Agency.",
    itemListElement: launchedProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: product.name,
        url: product.url,
        description: product.summary,
        image: absoluteUrl(product.logo),
        applicationCategory: product.category,
        operatingSystem: "Web",
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    })),
  };

  return <JsonLd data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };

  return <JsonLd data={data} />;
}

/** FAQ rich result — only render when the same questions are visible on the page. */
export function FaqJsonLd() {
  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: productFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <JsonLd data={data} />;
}

/** Article structured data for blog posts. */
export function ArticleJsonLd({ article }: { article: Article }) {
  const published = new Date(article.date);
  const isoDate = Number.isNaN(published.getTime())
    ? undefined
    : published.toISOString();

  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl("/og-image.png"),
    datePublished: isoDate,
    dateModified: isoDate,
    articleSection: article.category,
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: article.author,
      url: SITE_URL,
    },
    publisher: { "@id": organizationId },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${article.slug}`),
    },
  };

  return <JsonLd data={data} />;
}

/** Contact details for the contact page. */
export function ContactPageJsonLd() {
  const data: JsonLdValue = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": absoluteUrl("/contact#contactpage"),
    url: absoluteUrl("/contact"),
    name: `Contact ${COMPANY_NAME}`,
    description: `Contact ${COMPANY_NAME} in ${COMPANY_LOCATION} for AI development, consulting, training, and product partnerships.`,
    about: { "@id": organizationId },
  };

  return <JsonLd data={data} />;
}
