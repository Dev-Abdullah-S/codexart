'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Sparkles,
  Cpu,
  Workflow,
  Zap,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import HomeAiEngineIllustration from '@/components/shared/HomeAiEngineIllustration';

const agents = [
  { label: 'Data Ingestion Agent', pct: 94, color: '#4f46e5' },
  { label: 'RAG Synthesis Agent', pct: 87, color: '#7c3aed' },
  { label: 'Decision Orchestrator', pct: 99, color: '#10b981' },
];

const features = [
  {
    icon: <Cpu size={16} />,
    title: 'Multi-Agent Orchestration',
    desc: 'LangGraph DAGs with stateful agent handoffs, retries, and human-in-the-loop checkpoints.',
    color: '#4f46e5',
  },
  {
    icon: <Workflow size={16} />,
    title: 'Enterprise Hybrid RAG',
    desc: 'Vector search (pgvector/Pinecone) + BM25 reranking for deterministic, low-hallucination retrieval.',
    color: '#7c3aed',
  },
  {
    icon: <Zap size={16} />,
    title: 'Real-Time Automation',
    desc: 'Event-driven pipelines with Redis Celery workers, anomaly alerts, and zero-downtime deployments.',
    color: '#f59e0b',
  },
  {
    icon: <Sparkles size={16} />,
    title: 'Custom LLM Fine-Tuning',
    desc: 'Domain-specific LoRA fine-tuning with structured JSON output validation and confidence scoring.',
    color: '#10b981',
  },
];

export default function AiAutomationFeature() {
  const [barVisible, setBarVisible] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setBarVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component="section"
      ref={ref}
      sx={{
        py: { xs: 7, md: 9 },
        bgcolor: '#f1f5f9',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      {/* Subtle glow */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, lg: 7 }} sx={{ alignItems: 'center' }}>
          {/* Left: Visual mockup */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: '14px',
                overflow: 'hidden',
                border: '1px solid rgba(79, 70, 229, 0.18)',
                boxShadow: '0 16px 40px -8px rgba(79, 70, 229, 0.18)',
              }}
            >
              {/* SVG Illustration */}
              <Box sx={{ bgcolor: 'rgba(79,70,229,0.04)' }}>
                <HomeAiEngineIllustration height={340} />
              </Box>
            </Box>

            {/* 3 mini stat cards */}
            <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
              {[
                { label: '80%', sub: 'Labor Cost Reduction', icon: <Zap size={14} /> },
                { label: '$1.4M', sub: 'Avg. Annual Savings', icon: <Sparkles size={14} /> },
                { label: '99.99%', sub: 'Pipeline Uptime SLA', icon: <CheckCircle2 size={14} /> },
              ].map((s) => (
                <Grid key={s.label} size={{ xs: 4 }}>
                  <Box
                    sx={{
                      p: '10px 8px',
                      borderRadius: '10px',
                      bgcolor: '#ffffff',
                      border: '1px solid #e8edf4',
                      textAlign: 'center',
                      boxShadow: '0 2px 8px -2px rgba(15,23,42,0.06)',
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'center', color: '#4f46e5', mb: 0.25 }}>{s.icon}</Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#4f46e5', fontSize: '1rem', lineHeight: 1.2 }}>
                      {s.label}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 600 }}>
                      {s.sub}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Right: Copy + features */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Chip
                  label="AI AUTOMATION & AGENTIC SYSTEMS"
                  size="small"
                  color="primary"
                  sx={{ fontWeight: 700, height: 24, fontSize: '0.68rem', mb: 1.5 }}
                />
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' },
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    mb: 1.25,
                    color: '#0f172a',
                    lineHeight: 1.15,
                  }}
                >
                  Replace Slow Manual Processes with{' '}
                  <Box component="span" sx={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Autonomous AI Pipelines
                  </Box>
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
                  We engineer autonomous multi-agent systems that transform your most expensive manual workflows into
                  self-healing, deterministic execution engines — running 24/7 without human intervention.
                </Typography>
              </Box>

              {/* Feature grid */}
              <Grid container spacing={2}>
                {features.map((f) => (
                  <Grid key={f.title} size={{ xs: 12, sm: 6 }}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '10px',
                        bgcolor: '#ffffff',
                        border: '1px solid #e8edf4',
                        boxShadow: '0 2px 8px -2px rgba(15,23,42,0.05)',
                        height: '100%',
                        transition: 'all 0.2s ease',
                        '&:hover': { borderColor: f.color + '40', boxShadow: `0 6px 16px -4px ${f.color}20`, transform: 'translateY(-1px)' },
                      }}
                    >
                      <Box
                        sx={{
                          width: 30,
                          height: 30,
                          borderRadius: '7px',
                          bgcolor: f.color + '12',
                          color: f.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 1,
                        }}
                      >
                        {f.icon}
                      </Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#0f172a', display: 'block', mb: 0.5, fontSize: '0.82rem' }}>
                        {f.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.55, fontSize: '0.76rem' }}>
                        {f.desc}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* CTAs */}
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <Link href="/ai-solutions" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    endIcon={<ArrowRight size={16} />}
                    sx={{ py: 1.25, px: 3, fontWeight: 700, borderRadius: '9px' }}
                  >
                    Explore AI Solutions
                  </Button>
                </Link>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="outlined"
                    sx={{
                      py: 1.25, px: 3, fontWeight: 600, borderRadius: '9px',
                      borderColor: '#cbd5e1', color: '#334155',
                      '&:hover': { borderColor: '#4f46e5', color: '#4f46e5', bgcolor: 'rgba(79,70,229,0.04)' },
                    }}
                  >
                    Get a Free AI Audit
                  </Button>
                </Link>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
