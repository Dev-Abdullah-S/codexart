import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Selected Work — Case Studies & Portfolio',
  description:
    'Explore CodexArt\'s portfolio of high-impact digital products: SaaS platforms, AI automation pipelines, design systems, and enterprise web applications.',
  alternates: {
    canonical: 'https://codexart.studio/work',
  },
  openGraph: {
    title: 'Selected Work — Portfolio & Case Studies | CodexArt',
    description:
      'Real results: +180% MRR growth, $1.4M saved, 3.8x dev speed. Explore our portfolio of high-impact digital products.',
    url: 'https://codexart.studio/work',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function WorkLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
