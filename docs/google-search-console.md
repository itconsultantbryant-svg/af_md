# Google Search Console Setup

The site is already prepared for indexing: canonical URLs, `robots.txt`, an XML
sitemap, structured data, and social cards all point at
`https://www.afrimindtech.com`. The remaining steps happen in Google's dashboard.

## 1. Add the property

1. Go to <https://search.google.com/search-console>.
2. Choose **Add property**.
3. Pick **Domain** (recommended). It covers `www`, non-`www`, and every
   subdomain, and survives future URL changes.
4. Enter `afrimindtech.com` (no `https://`, no `www`).

> If you prefer **URL prefix**, use `https://www.afrimindtech.com/` exactly.

## 2. Verify ownership

### Option A — DNS (recommended for a Domain property)

Google gives you a TXT record such as:

```
google-site-verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Add it at your DNS provider (the registrar or Cloudflare) as a `TXT` record on
the root domain, then click **Verify**. Keep the record in place — Google checks
it periodically.

### Option B — HTML meta tag (URL prefix property)

Google gives you a tag like:

```html
<meta name="google-site-verification" content="xxxxxxxxxxxxxxxxxxxxxxxxxxxxx" />
```

1. Copy only the `content` value.
2. Add it as an environment variable in Vercel:

   ```bash
   vercel env add NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION production
   # paste the token when prompted
   ```

   Or set it in **Vercel → Project → Settings → Environment Variables**.
3. Redeploy so the tag is emitted. The app renders it automatically in
   `<head>` when `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set.
4. Click **Verify** in Search Console.

You can confirm the tag is live with:

```bash
curl -s https://www.afrimindtech.com/ | grep google-site-verification
```

## 3. Submit the sitemap

In Search Console → **Sitemaps**, submit:

```
https://www.afrimindtech.com/sitemap.xml
```

It includes the homepage, services, products, portfolio, training, blog, contact,
legal pages, and every blog article, with last-modified dates.

## 4. Request indexing for the most important pages

Use **URL Inspection** → **Request indexing** for:

- `https://www.afrimindtech.com/`
- `https://www.afrimindtech.com/products`
- `https://www.afrimindtech.com/services`
- `https://www.afrimindtech.com/about`
- `https://www.afrimindtech.com/contact`
- One or two blog articles

Repeat for each new product launch or major page.

## 5. Validate structured data

Run these through <https://search.google.com/test/rich-results>:

- `/` — Organization, WebSite
- `/products` — ItemList of SoftwareApplication, FAQPage, BreadcrumbList
- `/blog/<slug>` — BlogPosting
- `/contact` — ContactPage

Warnings about missing optional fields (for example `aggregateRating`) are
expected and do not block indexing.

## 6. What is already implemented

| Item | Where |
| --- | --- |
| Canonical URLs on every page | `lib/seo.ts`, page layouts |
| Open Graph + Twitter card (1200×630) | `public/og-image.png`, `app/layout.tsx` |
| Organization / WebSite JSON-LD | `components/seo/JsonLd.tsx` |
| Product, FAQ, Breadcrumb JSON-LD | `/products` layout |
| BlogPosting JSON-LD | `/blog/[slug]` |
| `robots.txt` with sitemap + host | `app/robots.ts` |
| XML sitemap with image entries | `app/sitemap.ts` |
| Web app manifest + icons | `app/manifest.ts`, `public/icon-*.png` |
| Google verification hook | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |

## 7. Bing / other engines

Bing Webmaster Tools can import the verified property directly from Google
Search Console. Submit the same sitemap there.

## 8. Ongoing checklist

- Keep product pages and blog posts updated — Search Console reports
  "Crawl rate" and "Page experience" issues.
- Add real social profile URLs to `sameAs` in
  `components/seo/JsonLd.tsx` once accounts exist. Do not use generic
  `linkedin.com` / `facebook.com` links for entity data.
- After each launch, add the new product to `lib/data/products.ts`; the
  `/products` page, homepage slider, sitemap, and structured data update
  automatically.
- Re-request indexing for changed pages after deploying.
