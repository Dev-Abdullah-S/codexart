import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Start a Project — Get a Free Architectural Review',
  description:
    'Start your project with CodexArt. Get a free architectural review, a guaranteed 48-hour proposal, and NDA-protected scoping. Fixed-sprint delivery with 100% IP ownership.',
  alternates: {
    canonical: 'https://codexart.studio/contact',
  },
  openGraph: {
    title: 'Start a Project with CodexArt — Free Architectural Review',
    description:
      'Ready to scale? Get your free architectural review and 48-hour proposal from CodexArt\'s senior engineering team.',
    url: 'https://codexart.studio/contact',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
