import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Privacy Policy — Data Protection & Sovereignty',
  description:
    'CodexArt Digital Studio privacy policy regarding client data handling, non-disclosure compliance, enterprise cloud security, and zero-data-retention AI pipelines.',
  alternates: {
    canonical: 'https://codexart.studio/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | CodexArt Studio',
    description: 'Our commitment to data sovereignty, enterprise privacy, and strict NDA compliance.',
    url: 'https://codexart.studio/privacy',
  },
};

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
