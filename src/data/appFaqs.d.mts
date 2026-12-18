export const appFaqs: Record<string, { q: string; a: string }[]>;
export function faqsFor(slug: string): { q: string; a: string }[];
export function faqJsonLd(slug: string): Record<string, unknown> | null;
