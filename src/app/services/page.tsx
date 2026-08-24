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
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import {
  ExpandMore,
  CheckCircle,
  RocketLaunch,
  AutoAwesome,
  Speed,
  Layers,
  Code,
  TrendingUp,
  VerifiedUser,
  Terminal,
} from '@mui/icons-material';
import DesignSystemPlayground from '@/components/services/DesignSystemPlayground';
import PillarAiAutomationIllustration from '@/components/shared/PillarAiAutomationIllustration';
import PillarDesignSystemIllustration from '@/components/shared/PillarDesignSystemIllustration';
import PillarWebAppsIllustration from '@/components/shared/PillarWebAppsIllustration';
import PillarGrowthEnginesIllustration from '@/components/shared/PillarGrowthEnginesIllustration';

const servicePillars = [
  {
    id: 'ai-automation',
    title: 'AI Automation & Multi-Agent Systems',
    tagline: 'Autonomous Cognitive Workflows',
    image: '/assets/images/ai-dashboard.png',
    description:
      'We engineer autonomous multi-agent pipelines and custom LLM integrations that transform slow, manual business processes into self-healing, deterministic execution engines.',
    capabilities: [
      'Multi-Agent Workflow Orchestration (LangGraph / CrewAI)',
      'Enterprise Hybrid RAG (Vector Search + BM25 Reranking)',
      'Custom LLM Fine-Tuning & Structured JSON Validation',
      'Automated Document Ingestion & Optical Table Parsing',
      'Continuous Feedback & Human-in-the-Loop Safeguards',
      'Real-time Anomaly Detection & Telemetry Alerts',
    ],
    architecture: 'FastAPI + Python + LangChain + PostgreSQL (pgvector) + Redis Celery Workers',
    idealFor: 'Fintech, Insurance, SaaS, High-Volume Operations seeking 60-80% labor cost reduction.',
  },
  {
    id: 'design-systems',
    title: 'UI/UX & Universal Design Systems',
    tagline: 'Pixel Precision Meets Design Tokens',
    image: '/assets/images/design-system.png',
    description:
      'We construct centralized, token-driven component libraries and high-fidelity interaction architectures that eliminate design debt and 4x engineering delivery speed.',
    capabilities: [
      'Design Token Architecture (W3C Standard Spacing/Colors)',
      '140+ Reusable Accessible React & MUI Components',
      'Figma Variable Syncing & Automated CI Asset Pipelines',
      'Micro-Interactions & 60fps GPU Motion choreography',
      'Strict WCAG 2.1 AAA Accessibility & Keyboard Nav',
      'Automated Storybook Visual Regression Testing',
    ],
    architecture: 'React + Material UI (MUI) + Tailwind CSS + Storybook + Figma Tokens',
    idealFor: 'Product-led SaaS, Enterprise Portals, Multi-brand ecosystems needing unified UX.',
  },
  {
    id: 'web-apps',
    title: 'High-Performance Web Applications',
    tagline: 'Next.js 15 & Distributed Architecture',
    image: '/assets/images/web-dashboard.png',
    description:
      'We architect, build, and deploy mission-critical web applications built for lightning-fast sub-second responses, resilient uptime, and effortless horizontal scale.',
    capabilities: [
      'Next.js 15 App Router & React Server Components (RSC)',
      'Distributed Edge Caching & Sub-500ms Global P95',
      'Real-Time WebSockets & Collaborative Canvas State',
      'Relational Database Modeling with Prisma & Postgres',
      'Enterprise SAML / OAuth SSO & Granular RBAC',
      'End-to-End Type Safety with TypeScript & Zod',
    ],
    architecture: 'Next.js 15 + TypeScript + Prisma + PostgreSQL + Redis + Vercel Edge',
    idealFor: 'Founders building 0-to-1 SaaS platforms or upgrading legacy monolithic portals.',
  },
  {
    id: 'growth-engines',
    title: 'Digital Growth Engines & Telemetry',
    tagline: 'Data-Driven Conversion Flywheels',
    image: '/assets/images/growth-engine.png',
    description:
      'We turn web applications into conversion-optimized growth flywheels through programmatic SEO, predictive A/B experimentation, and custom behavioral telemetry.',
    capabilities: [
      'Programmatic Edge Landing Page Generation',
      'Core Web Vitals 100/100 Benchmark Optimization',
      'Predictive Conversion Rate Optimization (CRO)',
      'Multi-Variant A/B Funnel Experimentation',
      'Custom Product Telemetry & Retention Cohorts',
      'Frictionless Checkout & Localized Currency Routing',
    ],
    architecture: 'Next.js Dynamic ISR + PostHog + Stripe API + Cloudflare Edge Workers',
    idealFor: 'High-growth eCommerce, B2B SaaS, and venture-backed startups accelerating ARR.',
  },
];

const tiers = [
  {
    name: 'Sprint Execution',
    subtitle: 'For rapid, focused feature delivery',
    price: '$9,500',
    period: 'per 2-week sprint',
    features: [
      '1 Senior Lead Engineer + 1 UI/UX Designer',
      'Dedicated Slack / Discord channel',
      'Daily async updates & weekly video demos',
      'Full CI/CD staging environment',
      '100% IP & source code ownership',
      'Guaranteed 2-week deliverable sprint goals',
    ],
    recommended: false,
  },
  {
    name: 'Dedicated Studio Squad',
    subtitle: 'For end-to-end 0-to-1 platform builds',
    price: '$18,500',
    period: 'per month',
    features: [
      'Full cross-functional squad (Lead, Frontend, AI/Backend, UX)',
      'Architectural blueprint & roadmap definition',
      'Continuous 2-week sprint iterations',
      'Custom Design System & component library',
      'Autonomous AI agent pipeline integration',
      'Priority 24/7 SLA & post-launch support',
    ],
    recommended: true,
  },
  {
    name: 'Enterprise Retainer',
    subtitle: 'For continuous innovation & high-scale ops',
    price: 'Custom',
    period: 'tailored roadmap',
    features: [
      'Multi-squad dedicated engineering capacity',
      'Custom on-premise private AI deployment',
      'Strict SOC2 & HIPAA compliance auditing',
      'Quarterly architectural reviews with Partners',
      'Sub-1-hour critical response SLA',
      'Executive dashboard & dedicated TPM',
    ],
    recommended: false,
  },
];

const faqs = [
  {
    q: 'How quickly can CodexArt kick off our project?',
    a: 'We can typically begin discovery and architectural mapping within 3 to 5 business days following project alignment and contract execution.',
  },
  {
    q: 'Do we own 100% of the intellectual property and source code?',
    a: 'Yes, unconditionally. All source code, Figma design files, database schemas, AI prompts, and documentation are transferred to your repository upon milestone completion.',
  },
  {
    q: 'Can you integrate AI agents into our existing legacy software?',
    a: 'Absolutely. We specialize in building secure API adapters and microservice bridges that allow modern autonomous LLM agents to communicate seamlessly with legacy SQL databases, ERPs, and internal CRMs.',
  },
  {
    q: 'How do you handle scope changes during a sprint?',
    a: 'We follow an agile Kanban & Sprint methodology. If priorities shift mid-sprint, we collaboratively swap equivalent-effort backlog items with zero penalty fees or administrative friction.',
  },
];

export default function ServicesPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 740, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Chip
            label="FULL-SPECTRUM DIGITAL ENGINEERING"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 2,
            }}
          >
            Capabilities Engineered for <span className="gradient-text">Unfair Competitive Advantage</span>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem', lineHeight: 1.65 }}>
            We do not provide generic agency services. We deliver high-caliber technical architecture,
            bespoke UI aesthetics, and autonomous AI automation tailored for exponential scale.
          </Typography>
        </Box>

        {/* In-Depth Pillars */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 6 }, mb: { xs: 6, md: 8 } }}>
          {servicePillars.map((pillar, index) => {
            const isEven = index % 2 === 0;
            return (
              <Box
                key={pillar.id}
                id={pillar.id}
                sx={{
                  p: { xs: 2.5, sm: 3.5, md: 4 },
                  borderRadius: '14px',
                  bgcolor: '#ffffff',
                  border: '1px solid #e8edf4',
                  boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: '#c7d2fe',
                    boxShadow: '0 12px 32px -6px rgba(79, 70, 229, 0.12)',
                  },
                }}
              >
                <Grid container spacing={{ xs: 3, lg: 4 }} sx={{ alignItems: 'center' }} direction={isEven ? 'row' : 'row-reverse'}>
                  {/* Visual Asset - MongoDB-Style Animated Isometric SVG */}
                  <Grid size={{ xs: 12, lg: 5 }}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        bgcolor: pillar.id === 'ai-automation' ? 'rgba(79, 70, 229, 0.04)' : pillar.id === 'design-systems' ? '#f5f3ff' : pillar.id === 'web-apps' ? 'rgba(14, 165, 233, 0.04)' : 'rgba(16, 185, 129, 0.04)',
                        border: '1px solid #e8edf4',
                        boxShadow: '0 8px 24px -6px rgba(15, 23, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {pillar.id === 'ai-automation' && <PillarAiAutomationIllustration height={260} />}
                      {pillar.id === 'design-systems' && <PillarDesignSystemIllustration height={260} />}
                      {pillar.id === 'web-apps' && <PillarWebAppsIllustration height={260} />}
                      {pillar.id === 'growth-engines' && <PillarGrowthEnginesIllustration height={260} />}
                    </Box>
                  </Grid>

                  {/* Copy & Capabilities */}
                  <Grid size={{ xs: 12, lg: 7 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      <Chip
                        label={pillar.tagline}
                        size="small"
                        color="primary"
                        sx={{ width: 'fit-content', fontWeight: 800 }}
                      />
                      <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                        {pillar.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                        {pillar.description}
                      </Typography>

                      {/* Capabilities Grid */}
                      <Typography variant="subtitle2" color="text.primary" sx={{ textTransform: 'uppercase', mt: 1, fontWeight: 800 }}>
                        Core Deliverables:
                      </Typography>
                      <Grid container spacing={1.5}>
                        {pillar.capabilities.map((cap, i) => (
                          <Grid key={i} size={{ xs: 12, sm: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                              <CheckCircle sx={{ fontSize: 16, color: 'primary.main', mt: 0.3 }} />
                              <Typography variant="caption" color="text.primary" sx={{ fontWeight: 600 }}>
                                {cap}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>

                      {/* Tech Spec Callout */}
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          bgcolor: (theme) => (theme.palette.mode === 'light' ? '#f1f5f9' : '#1e293b'),
                          mt: 1,
                        }}
                      >
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: "block" }}>
                          TYPICAL STACK ARCHITECTURE:
                        </Typography>
                        <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                          {pillar.architecture}
                        </Typography>
                      </Box>

                      <Box sx={{ pt: 1 }}>
                        <Link href="/contact" style={{ textDecoration: 'none' }}>
                          <Button variant="contained" color="primary" startIcon={<RocketLaunch />}>
                            Request Proposal for this Solution
                          </Button>
                        </Link>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            );
          })}
        </Box>

        {/* Interactive Live Design System Token Playground */}
        <DesignSystemPlayground />

        {/* Engagement Models & Pricing Tiers */}
        <Box sx={{ mb: { xs: 8, md: 10 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 740, mx: 'auto', mb: 8 }}>
            <Chip label="TRANSPARENT ENGAGEMENT" size="small" color="primary" sx={{ fontWeight: 800, mb: 1.5 }} />
            <Typography variant="h2" gutterBottom sx={{ fontWeight: 800, letterSpacing: "-0.03em" }}>
              Flexible Engagement Models
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Choose the exact squad structure that matches your current stage and product velocity.
            </Typography>
          </Box>

          <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
            {tiers.map((tier, index) => (
              <Grid key={index} size={{ xs: 12, md: 4 }}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    p: { xs: 2.5, md: 3 },
                    borderRadius: 2,
                    position: 'relative',
                    borderColor: tier.recommended ? 'primary.main' : undefined,
                    borderWidth: tier.recommended ? 2 : 1,
                    boxShadow: tier.recommended ? '0 10px 25px -5px rgba(79, 70, 229, 0.2)' : undefined,
                  }}
                >
                  {tier.recommended && (
                    <Chip
                      label="MOST POPULAR FOR SAAS"
                      color="primary"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: -12,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontWeight: 800,
                        fontSize: '0.65rem',
                        height: 22,
                      }}
                    />
                  )}

                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 800 }}>
                    {tier.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.85rem' }}>
                    {tier.subtitle}
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, display: "inline" }}>
                      {tier.price}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                      / {tier.period}
                    </Typography>
                  </Box>

                  <Divider sx={{ mb: 2 }} />

                  <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1.25, mb: 3, flexGrow: 1 }}>
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle sx={{ fontSize: 14, color: 'primary.main', mt: 0.2 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </Box>

                  <Link href="/contact" style={{ textDecoration: 'none', width: '100%' }}>
                    <Button
                      variant={tier.recommended ? 'contained' : 'outlined'}
                      color="primary"
                      fullWidth
                      size="medium"
                      sx={{ py: 1.25, fontWeight: 700, borderRadius: 2 }}
                    >
                      Choose {tier.name}
                    </Button>
                  </Link>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* FAQ Accordion */}
        <Box sx={{ maxWidth: 840, mx: 'auto', mb: { xs: 6, md: 10 } }}>
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Chip label="FREQUENTLY ASKED QUESTIONS" size="small" color="primary" sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }} />
            <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: "-0.02em", fontSize: { xs: '1.5rem', md: '2rem' } }}>
              Everything You Need to Know
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                sx={{
                  borderRadius: '10px !important',
                  '&:before': { display: 'none' },
                  bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#0f172a'),
                  border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
                  boxShadow: 'none',
                }}
              >
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0, pb: 3 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
