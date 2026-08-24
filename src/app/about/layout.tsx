import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About — Our Studio, Manifesto & Engineering Team',
  description:
    'Learn about CodexArt Studio — our engineering philosophy, the Tech Art Manifesto, and the senior team behind every high-impact digital product we build.',
  alternates: {
    canonical: 'https://codexart.studio/about',
  },
  openGraph: {
    title: 'About CodexArt — Engineering Excellence Meets Design Craft',
    description:
      'Meet the senior engineers and designers behind CodexArt. Discover our philosophy: where code precision meets bespoke aesthetics.',
    url: 'https://codexart.studio/about',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
