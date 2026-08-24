import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import MetricsSection from '@/components/home/MetricsSection';
import BentoServices from '@/components/home/BentoServices';
import AiAutomationFeature from '@/components/home/AiAutomationFeature';
import FeaturedWork from '@/components/home/FeaturedWork';
import ProcessSection from '@/components/home/ProcessSection';
import InteractiveEstimator from '@/components/home/InteractiveEstimator';
import TechStackMatrix from '@/components/home/TechStackMatrix';
import Testimonials from '@/components/home/Testimonials';
import CtaBanner from '@/components/home/CtaBanner';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://codexart.studio',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MetricsSection />
      <BentoServices />
      <AiAutomationFeature />
      <FeaturedWork />
      <ProcessSection />
      <InteractiveEstimator />
      <TechStackMatrix />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
