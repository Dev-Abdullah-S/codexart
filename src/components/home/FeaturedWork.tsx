'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import {
  ArrowRight,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';
import CaseStudyModal, { CaseStudyData } from '@/components/shared/CaseStudyModal';
import CaseStudyVanguardIllustration from '@/components/shared/CaseStudyVanguardIllustration';
import CaseStudyNexusIllustration from '@/components/shared/CaseStudyNexusIllustration';
import CaseStudyAuraIllustration from '@/components/shared/CaseStudyAuraIllustration';
import CaseStudyFintechIllustration from '@/components/shared/CaseStudyFintechIllustration';

export const caseStudiesList: CaseStudyData[] = [
  {
    id: 'cognitive-engine',
    title: 'Cognitive Automation & ETL',
    client: 'Vanguard Global',
    category: 'AI & Machine Learning',
    image: '/assets/images/ai-dashboard.png',
    metrics: [
      { label: 'Efficiency', value: '+210%' },
      { label: 'Triage Time', value: '45s -> 1.2s' },
      { label: 'Error Rate', value: '-99.4%' },
      { label: 'Annual Saved', value: '$1.4M' },
    ],
    summary:
      'Enterprise-grade multi-agent automation system parsing, validating, and reconciling 500,000+ monthly documents with near-zero human intervention.',
    challenge:
      'Vanguard processed tens of thousands of complex loan and compliance forms manually, causing 48-hour turnarounds, audit bottlenecks, and escalating labor costs.',
    solution:
      'Implemented an autonomous agent network using custom fine-tuned LLMs, vector-based semantic retrieval, and distributed Celery workers with strict human-in-the-loop review guards.',
    results: [
      'Over 500,000 documents reconciled monthly with 99.8% precision.',
      'Reduced average processing time from 45 seconds to 1.2 seconds per form.',
      'Achieved full SOC2 and GDPR compliance with automated tamper-proof audit trails.',
    ],
    techStack: ['Python', 'LangChain', 'FastAPI', 'PostgreSQL', 'AWS Bedrock'],
  },
  {
    id: 'saas-command-center',
    title: 'Multi-Tenant SaaS Command Center',
    client: 'Nexus Cloud Systems',
    category: 'Enterprise Web Apps',
    image: '/assets/images/web-dashboard.png',
    metrics: [
      { label: 'MRR Growth', value: '+180%' },
      { label: 'P95 Latency', value: '<320ms' },
      { label: 'Retention', value: '94%' },
      { label: 'Lighthouse', value: '100/100' },
    ],
    summary:
      'End-to-end design and engineering of a high-throughput multi-tenant SaaS analytics platform featuring real-time collaborative dashboards and sub-second global responses.',
    challenge:
      'Nexus struggled with a legacy monolithic dashboard that lagged under concurrent multi-tenant queries and suffered from fragmented UI experiences.',
    solution:
      'Re-architected the stack to Next.js 15 App Router, React Server Components, Tailwind CSS token system, and edge-cached GraphQL API endpoints.',
    results: [
      'Sub-320ms global P95 response time across 14 geographic edge regions.',
      '180% increase in Monthly Recurring Revenue following the 2.0 release.',
      'Zero downtime recorded during 10x traffic spikes on Black Friday.',
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Cloudflare Workers'],
  },
  {
    id: 'design-system-core',
    title: 'Universal Design System & Studio',
    client: 'Aura Labs',
    category: 'Design Systems',
    image: '/assets/images/design-system.png',
    metrics: [
      { label: 'Dev Velocity', value: '3.8x' },
      { label: 'UI Inconsistency', value: '-92%' },
      { label: 'Accessibility', value: 'WCAG AAA' },
      { label: 'Components', value: '140+' },
    ],
    summary:
      'Comprehensive multi-brand design system featuring 140+ tokenized React and MUI components, dark/light themes, and automated Figma-to-code syncing.',
    challenge:
      'Aura Labs had 4 separate product teams building disjointed UI components, doubling frontend development cycles and causing brand erosion.',
    solution:
      'Built a centralized token-driven design library with automated Storybook visual regression tests and npm package distribution.',
    results: [
      'Product teams now ship new features 3.8x faster.',
      'Achieved 100% WCAG AAA accessibility across all enterprise portals.',
      'Eliminated redundant component codebases across 6 distributed repositories.',
    ],
    techStack: ['React', 'Material UI', 'Storybook', 'Figma Tokens', 'Emotion'],
  },
  {
    id: 'fintech-growth-flywheel',
    title: 'High-Velocity Conversion Engine',
    client: 'Stripe Ecosystem',
    category: 'Growth Engines',
    image: '/assets/images/growth-engine.png',
    metrics: [
      { label: 'Conversion', value: '+34.6%' },
      { label: 'Organic Lift', value: '+240%' },
      { label: 'TTI Speed', value: '0.8s' },
      { label: 'Revenue Lift', value: '+$3.8M' },
    ],
    summary:
      'High-performance web architecture with programmatic SEO landing pages, predictive A/B experimentation, and frictionless localized checkout routing.',
    challenge:
      'High bounce rate on checkout funnels and slow page loads were throttling user acquisition across global markets.',
    solution:
      'Implemented edge-rendered dynamic landing pages, Core Web Vitals optimizations, and localized payment routing.',
    results: [
      'Conversion rate surged by +34.6% within 45 days.',
      'Generated over $3.8M in incremental gross revenue.',
      'Achieved top 3 Google SERP rankings for 42 high-intent search queries.',
    ],
    techStack: ['Next.js', 'Vercel Edge', 'Stripe API', 'PostHog', 'Tailwind CSS'],
  },
];

export default function FeaturedWork() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = React.useState<CaseStudyData | null>(null);

  const categories = ['All', 'AI & Machine Learning', 'Enterprise Web Apps', 'Design Systems', 'Growth Engines'];

  const filteredProjects = activeTab === 'All'
    ? caseStudiesList
    : caseStudiesList.filter((item) => item.category === activeTab);

  return (
    <Box
      component="section"
      id="work"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#070b14'),
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, mb: 5, gap: 2 }}>
          <Box sx={{ maxWidth: 640 }}>
            <Chip label="PROVEN IMPACT" size="small" color="primary" sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }} />
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.75rem', sm: '2.1rem', md: '2.5rem' },
                fontWeight: 800,
                letterSpacing: '-0.03em',
                mb: 1,
              }}
            >
              Selected Featured Work
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
              A curated showcase of high-stakes digital platforms where we converted complex engineering challenges into industry-defining outcomes.
            </Typography>
          </Box>

          <Link href="/work" style={{ textDecoration: 'none' }}>
            <Button
              variant="outlined"
              color="primary"
              endIcon={<ArrowRight size={15} />}
              sx={{ fontWeight: 700, borderRadius: 2, textTransform: 'none', px: 2, py: 0.75, fontSize: '0.85rem' }}
            >
              View All Case Studies
            </Button>
          </Link>
        </Box>

        {/* Filter Tabs */}
        <Box sx={{ mb: 4, borderBottom: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}` }}>
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'none',
                minHeight: 40,
                px: 2,
              },
            }}
          >
            {categories.map((cat) => (
              <Tab key={cat} label={cat} value={cat} />
            ))}
          </Tabs>
        </Box>

        {/* Projects Grid: 3 or 2 Column Proportions */}
        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Box
                onClick={() => setSelectedCaseStudy(project)}
                sx={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  bgcolor: '#ffffff',
                  border: '1px solid #e8edf4',
                  cursor: 'pointer',
                  transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.05)',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 28px -6px rgba(79, 70, 229, 0.12)',
                    borderColor: '#c7d2fe',
                  },
                }}
              >
                {/* Visual SVG Header */}
                <Box sx={{ position: 'relative', width: '100%', height: 160, bgcolor: project.id === 'cognitive-engine' ? 'rgba(79, 70, 229, 0.04)' : project.id === 'design-system-core' ? '#f5f3ff' : project.id === 'saas-command-center' ? 'rgba(14, 165, 233, 0.04)' : 'rgba(16, 185, 129, 0.04)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {project.id === 'cognitive-engine' && <CaseStudyVanguardIllustration height={160} />}
                  {project.id === 'saas-command-center' && <CaseStudyNexusIllustration height={160} />}
                  {project.id === 'design-system-core' && <CaseStudyAuraIllustration height={160} />}
                  {project.id === 'fintech-growth-flywheel' && <CaseStudyFintechIllustration height={160} />}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      right: 10,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.92)',
                        color: '#0f172a',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        height: 22,
                        backdropFilter: 'blur(6px)',
                        border: '1px solid #e2e8f0',
                      }}
                    />
                    <Chip
                      icon={<TrendingUp size={12} className="text-emerald-500" />}
                      label={project.metrics[0].value}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.92)',
                        color: '#10b981',
                        fontWeight: 800,
                        fontSize: '0.65rem',
                        height: 22,
                        backdropFilter: 'blur(6px)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                      }}
                    />
                  </Box>
                </Box>

                {/* Card Content */}
                <Box sx={{ p: 2.25, display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 1.25 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: '0.04em' }}>
                    {project.client}
                  </Typography>

                  <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.3, fontSize: '0.975rem', color: 'text.primary' }}>
                    {project.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: '0.8rem',
                      lineHeight: 1.5,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {project.summary}
                  </Typography>

                  {/* Compact Metrics Bar */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: 1,
                      p: 1,
                      borderRadius: 1.5,
                      bgcolor: (theme) => (theme.palette.mode === 'light' ? '#f8fafc' : '#141d33'),
                      border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.05)'}`,
                      mt: 'auto',
                    }}
                  >
                    {project.metrics.slice(0, 2).map((m, i) => (
                      <Box key={i}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', fontSize: '0.65rem' }}>
                          {m.label}
                        </Typography>
                        <Typography variant="caption" color="primary.main" sx={{ fontWeight: 800, fontSize: '0.8rem' }}>
                          {m.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* Card Footer */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 0.5 }}>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                      {project.techStack.slice(0, 2).map((t) => (
                        <Chip key={t} label={t} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20, px: 0.25 }} />
                      ))}
                    </Box>
                    <Typography variant="caption" color="primary.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 700, fontSize: '0.75rem' }}>
                      View Study <ExternalLink size={12} />
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Case Study Modal */}
      <CaseStudyModal
        open={Boolean(selectedCaseStudy)}
        onClose={() => setSelectedCaseStudy(null)}
        caseStudy={selectedCaseStudy}
      />
    </Box>
  );
}
