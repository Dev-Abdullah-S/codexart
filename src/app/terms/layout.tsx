import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Studio Master Services Agreement',
  description:
    'CodexArt Digital Studio terms of service, fixed-sprint delivery standards, IP assignments, SLA guarantees, and payment schedules.',
  alternates: {
    canonical: 'https://codexart.studio/terms',
  },
  openGraph: {
    title: 'Terms & Conditions | CodexArt Studio',
    description: 'Master services agreement, sprint guarantees, and IP terms for CodexArt engineering engagements.',
    url: 'https://codexart.studio/terms',
  },
};

export default function TermsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
