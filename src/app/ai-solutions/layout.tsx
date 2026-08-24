import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'AI Solutions — Autonomous Agents & Enterprise RAG Pipelines',
  description:
    'Discover CodexArt\'s AI capabilities: LangGraph multi-agent orchestration, hybrid RAG pipelines, LLM fine-tuning, and AI ROI calculator for enterprise transformation.',
  alternates: {
    canonical: 'https://codexart.studio/ai-solutions',
  },
  openGraph: {
    title: 'AI Solutions — Autonomous Agents & Enterprise RAG | CodexArt',
    description:
      'Autonomous AI automation: multi-agent orchestration, hybrid RAG, custom LLM pipelines, and real-time telemetry for enterprise workflows.',
    url: 'https://codexart.studio/ai-solutions',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  keywords: [
    'AI Automation Agency',
    'LangGraph Multi-Agent',
    'Enterprise RAG Pipeline',
    'LLM Fine-Tuning',
    'AI Workflow Automation',
    'Autonomous AI Systems',
    'OpenAI GPT-4 Integration',
  ],
};

export default function AiSolutionsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
