export interface Testimonial {
  quote: string;
  source: string;
}

export interface Promo {
  label: string;
  /** ISO date (inclusive) */
  start: string;
  /** ISO date (inclusive) */
  end: string;
}

export interface CatalogApp {
  slug: string;
  name: string;
  storeName: string;
  /** Folder name under ../../Apps */
  source: string;
  job: string;
  description: string;
  accent: string;
  /** Absent while the app is `comingSoon`, and for a Mac-only app. */
  appStoreUrl?: string;
  /** Not released yet: shown as "Coming soon", with no store link. */
  comingSoon?: boolean;
  macAppStoreUrl?: string;
  platforms: string[];
  /** An iPhone/iPad app that Apple silicon Macs can also run ("Designed for iPad"); the catalog table shows a half dot under Mac. */
  iosOnMac?: boolean;
  languages: string[];
  price: string;
  priceDetail: string;
  promo?: Promo;
  category: string;
  offers: { price: string; priceCurrency: string };
  testimonials: Testimonial[];
}

export const SITE_URL: string;
export const apps: CatalogApp[];
export function findApp(slug: string): CatalogApp | undefined;
