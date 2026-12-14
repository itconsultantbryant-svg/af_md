/** Official company branding */
export const COMPANY_NAME = "AfriMind Tech&AI Consulting Agency";
export const COMPANY_SHORT = "AfriMind";
export const COMPANY_TAGLINE = "AI Built for Africa. Trusted Worldwide.";
export const COMPANY_LEGAL = "AfriMind Tech&AI Consulting Agency Ltd";
export const COMPANY_LOCATION = "Monrovia, Liberia";
export const COMPANY_EMAIL = "info@afrimindtech.com";
export const COMPANY_PHONE = "+231775592486";
export const COMPANY_PHONE_DISPLAY = "+231 77 559 2486";
/** Digits only — for wa.me links */
export const COMPANY_WHATSAPP = "231775592486";

/** Canonical production URL. Trailing slashes are stripped so `${COMPANY_URL}/path` is always safe. */
export const COMPANY_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.afrimindtech.com"
).replace(/\/+$/, "");

export const COMPANY_DESCRIPTION =
  `${COMPANY_NAME} is an AI and technology consulting agency headquartered in ${COMPANY_LOCATION}. ` +
  "We build custom AI solutions, chatbots, data systems, and AI training programs for businesses, " +
  "NGOs, and governments across Africa and worldwide. Our launched products include CareerScope, " +
  "Novixa AI, and Market Junction.";

export const COMPANY_FOUNDER = "Samson Bryant";
