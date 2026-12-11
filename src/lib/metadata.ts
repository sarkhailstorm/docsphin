import type { Metadata } from 'next';
import { site } from '@/config';

// What the picture itself shows, which is the same on every page
const OG_ALT = `${site.name} — ${site.tagline}`;

// Next replaces openGraph and twitter outright instead of merging them into the
// root layout's, so a page that sets either has to restate the whole card
// Link scrapers cut a card's text off, so a page with a long description passes a short one
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  card: string = description,
): Metadata {
  const headline = `${title} — ${site.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: headline,
      description: card,
      siteName: site.name,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: OG_ALT }],
    },
    twitter: {
      card: 'summary_large_image',
      title: headline,
      description: card,
      images: ['/og.png'],
    },
  };
}
