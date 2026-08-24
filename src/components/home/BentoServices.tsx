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
} from '@mui/material';
import {
  ArrowRight,
  Palette,
  Sparkles,
  Terminal,
  TrendingUp,
  Check,
} from 'lucide-react';
import BentoDesignIllustration from '@/components/shared/BentoDesignIllustration';
import BentoWebDevIllustration from '@/components/shared/BentoWebDevIllustration';
import BentoGrowthIllustration from '@/components/shared/BentoGrowthIllustration';
import BentoAiAgentsIllustration from '@/components/shared/BentoAiAgentsIllustration';


export default function BentoServices() {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        py: { xs: 7, md: 9 },
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 5, md: 6 } }}>
          <Chip
            label="OUR EXPERTISE"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, letterSpacing: '0.05em', mb: 1.5, height: 24, fontSize: '0.68rem' }}
          />
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 1,
              color: '#0f172a',
            }}
          >
            Engineering Digital Experiences That Scale
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem', maxWidth: 560, mx: 'auto' }}>
            We bridge the gap between technical architecture and seamless user interaction.
          </Typography>
        </Box>

        {/* Bento Grid */}
        <Grid container spacing={3}>
          {/* Card 1: UI/UX & Design Systems (Wide Featured Card) */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Box
              sx={{
                borderRadius: '14px',
                bgcolor: '#ffffff',
                border: '1px solid #e8edf4',
                overflow: 'hidden',
                height: '100%',
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.06)',
                transition: 'all 0.22s ease',
                '&:hover': {
                  borderColor: '#c7d2fe',
                  boxShadow: '0 10px 28px -5px rgba(79, 70, 229, 0.14)',
                },
              }}
            >
              <Box sx={{ p: { xs: 2.5, sm: 3.5 }, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.75 }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: '8px',
                      bgcolor: 'rgba(79, 70, 229, 0.08)',
                      color: '#4f46e5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Palette size={18} />
                  </Box>
                  <Chip label="Core Specialty" size="small" color="primary" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700 }} />
                </Box>

                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.02em' }}>
                  UI/UX &amp; Digital Branding
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.6 }}>
                  Crafting intuitive, gallery-grade interfaces that prioritize clarity and conversion. We forge robust design systems that ensure visual harmony across every digital touchpoint.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Check size={14} className="text-emerald-500 shrink-0" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      Bespoke Design Token Architecture &amp; Variable Systems
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Check size={14} className="text-emerald-500 shrink-0" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      Predictive Conversion Rate Optimization (CRO)
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Check size={14} className="text-emerald-500 shrink-0" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      100% WCAG AAA Compliant Component Libraries
                    </Typography>
                  </Box>
                </Box>

                <Link href="/services#design-systems" style={{ textDecoration: 'none', width: 'fit-content' }}>
                  <Typography
                    variant="caption"
                    color="primary.main"
                    sx={{
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      fontSize: '0.825rem',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Explore Methodology <ArrowRight size={14} />
                  </Typography>
                </Link>
              </Box>

              <Box sx={{ flex: 1, minHeight: { xs: 200, md: 'auto' }, bgcolor: '#f0f0ff', borderLeft: { md: '1px solid #e8edf4' }, borderTop: { xs: '1px solid #e8edf4', md: 'none' }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BentoDesignIllustration height={280} />
              </Box>
            </Box>
          </Grid>

          {/* Card 2: Web Development */}
          <Grid size={{ xs: 12, md: 6, lg: 4 }}>
            <Box
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: '14px',
                bgcolor: '#ffffff',
                border: '1px solid #e8edf4',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.06)',
                transition: 'all 0.22s ease',
                '&:hover': {
                  borderColor: '#c7d2fe',
                  boxShadow: '0 10px 28px -5px rgba(79, 70, 229, 0.14)',
                },
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '8px',
                  bgcolor: 'rgba(79, 70, 229, 0.08)',
                  color: '#4f46e5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1.75,
                }}
              >
                <Terminal size={18} />
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.01em' }}>
                Web Development &amp; Architecture
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.6, flexGrow: 1 }}>
                Robust, scalable, and lightning-fast web applications built on modern technology stacks with sub-second global responses.
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                <Chip label="Next.js 15" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
                <Chip label="TypeScript" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
                <Chip label="GraphQL / REST" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
                <Chip label="Edge Caching" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
              </Box>

              <Link href="/services#web-apps" style={{ textDecoration: 'none' }}>
                <Typography
                  variant="caption"
                  color="primary.main"
                  sx={{
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    fontSize: '0.825rem',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  View Tech Stack <ArrowRight size={14} />
                </Typography>
              </Link>

              {/* Illustration accent */}
              <Box sx={{ mt: 2.5, mx: -1, mb: -1, borderRadius: '0 0 12px 12px', overflow: 'hidden', bgcolor: 'rgba(14,165,233,0.05)', borderTop: '1px solid #e8edf4' }}>
                <BentoWebDevIllustration height={180} />
              </Box>
            </Box>
          </Grid>

          {/* Card 3: Growth Engineering */}
          <Grid size={{ xs: 12, md: 6, lg: 5 }}>
            <Box
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: '14px',
                bgcolor: '#ffffff',
                border: '1px solid #e8edf4',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.06)',
                transition: 'all 0.22s ease',
                '&:hover': {
                  borderColor: '#c7d2fe',
                  boxShadow: '0 10px 28px -5px rgba(79, 70, 229, 0.14)',
                },
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '8px',
                  bgcolor: 'rgba(79, 70, 229, 0.08)',
                  color: '#4f46e5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1.75,
                }}
              >
                <TrendingUp size={18} />
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.01em' }}>
                Growth Engineering &amp; Telemetry
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.6, flexGrow: 1 }}>
                Data-driven strategies and technical optimizations to accelerate user acquisition, Core Web Vitals speed, and revenue retention.
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                <Chip label="Core Web Vitals 100/100" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
                <Chip label="A/B Funnels" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
                <Chip label="Programmatic SEO" size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
              </Box>

              <Link href="/services#growth-engines" style={{ textDecoration: 'none' }}>
                <Typography
                  variant="caption"
                  color="primary.main"
                  sx={{
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    fontSize: '0.825rem',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  Our Growth Approach <ArrowRight size={14} />
                </Typography>
              </Link>

              {/* Illustration accent */}
              <Box sx={{ mt: 2.5, mx: -1, mb: -1, borderRadius: '0 0 12px 12px', overflow: 'hidden', bgcolor: 'rgba(16,185,129,0.05)', borderTop: '1px solid #e8edf4' }}>
                <BentoGrowthIllustration height={180} />
              </Box>
            </Box>
          </Grid>

          {/* Card 4: AI Automation & Agentic Systems (Wide Card) */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Box
              sx={{
                borderRadius: '14px',
                bgcolor: '#ffffff',
                border: '1px solid #e8edf4',
                overflow: 'hidden',
                height: '100%',
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.06)',
                transition: 'all 0.22s ease',
                '&:hover': {
                  borderColor: '#c7d2fe',
                  boxShadow: '0 10px 28px -5px rgba(79, 70, 229, 0.14)',
                },
              }}
            >
              <Box sx={{ p: { xs: 2.5, sm: 3.5 }, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.75 }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: '8px',
                      bgcolor: 'rgba(79, 70, 229, 0.08)',
                      color: '#4f46e5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Sparkles size={18} />
                  </Box>
                  <Chip label="High Impact" size="small" color="primary" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700 }} />
                </Box>

                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.02em' }}>
                  AI Automation &amp; Agentic Workflows
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.6 }}>
                  Building agentic workflows and large-scale AI applications that transform operational efficiency through deterministic intelligent automation.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Check size={14} className="text-emerald-500 shrink-0" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      Multi-Agent Orchestration (LangGraph / DAGs)
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Check size={14} className="text-emerald-500 shrink-0" />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      Enterprise Hybrid RAG &amp; Private VPC LLMs
                    </Typography>
                  </Box>
                </Box>

                <Link href="/ai-solutions" style={{ textDecoration: 'none', width: 'fit-content' }}>
                  <Typography
                    variant="caption"
                    color="primary.main"
                    sx={{
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      fontSize: '0.825rem',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Explore AI Solutions &amp; Simulator <ArrowRight size={14} />
                  </Typography>
                </Link>
              </Box>

              <Box sx={{ flex: 1, minHeight: { xs: 200, md: 'auto' }, bgcolor: 'rgba(79,70,229,0.04)', borderLeft: { md: '1px solid #e8edf4' }, borderTop: { xs: '1px solid #e8edf4', md: 'none' }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BentoAiAgentsIllustration height={280} />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
