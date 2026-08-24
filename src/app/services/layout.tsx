import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Services — Web Apps, AI Automation & Design Systems',
  description:
    'Explore CodexArt\'s full-service offerings: high-performance Next.js web applications, autonomous multi-agent AI pipelines, universal design systems, and growth engineering.',
  alternates: {
    canonical: 'https://codexart.studio/services',
  },
  openGraph: {
    title: 'Services — Web Apps, AI Automation & Design Systems | CodexArt',
    description:
      'Full-service software studio: Next.js 15 web apps, LangGraph AI agents, tokenized design systems, and growth telemetry.',
    url: 'https://codexart.studio/services',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  keywords: [
    'Web Application Development',
    'AI Automation Services',
    'Design System Agency',
    'LangGraph Multi-Agent',
    'Next.js Development Agency',
    'React UI Development',
  ],
};

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
