'use client';

import * as React from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Chip,
} from '@mui/material';
import { Search, Palette, Code2, Rocket, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discovery & Architecture',
    subtitle: 'Strategic alignment & technical blueprint',
    icon: <Search size={18} />,
    description:
      'We conduct deep architectural audits, stakeholder interviews, user journey mapping, and define precise milestone KPIs before writing a single line of code.',
    deliverables: ['System Architecture Diagram', 'User Journey Maps', 'Sprint Roadmap & Milestones', 'Tech Stack Selection'],
    color: '#4f46e5',
  },
  {
    number: '02',
    title: 'UI/UX & Design Tokens',
    subtitle: 'High-fidelity aesthetic prototyping',
    icon: <Palette size={18} />,
    description:
      'We create interactive wireframes, custom design systems, micro-animations, and responsive prototypes in Figma with complete tokenized design specs.',
    deliverables: ['Tokenized Component Library', 'Interactive Figma Prototypes', 'Responsive Layout Specs', 'Motion & Micro-interactions'],
    color: '#7c3aed',
  },
  {
    number: '03',
    title: 'Full-Stack Engineering',
    subtitle: 'Production-grade rapid sprint builds',
    icon: <Code2 size={18} />,
    description:
      'Our senior engineers build your product in rapid two-week sprints featuring continuous CI/CD pipelines, automated testing, and daily staging deployments.',
    deliverables: ['Clean, Documented Source Code', 'Automated Test Coverage', 'CI/CD Deployment Pipelines', 'Weekly Demo Previews'],
    color: '#0ea5e9',
  },
  {
    number: '04',
    title: 'Launch & Growth',
    subtitle: 'Zero-downtime deployment & telemetry',
    icon: <Rocket size={18} />,
    description:
      'We orchestrate high-availability production launches, implement telemetry and error tracking, and continuously optimize for conversion and speed.',
    deliverables: ['Global Edge Deployment', 'Real-time Telemetry & APM', 'Core Web Vitals 100/100', 'Post-Launch SLA Support'],
    color: '#10b981',
  },
];

export default function ProcessSection() {
  return (
    <Box
      component="section"
      id="process"
      sx={{ py: { xs: 7, md: 9 }, bgcolor: '#f8fafc', position: 'relative' }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto', mb: { xs: 5, md: 6 } }}>
          <Chip
            label="THE CODEXART METHODOLOGY"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.68rem' }}
          />
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' }, fontWeight: 800, letterSpacing: '-0.03em', mb: 1, color: '#0f172a' }}
          >
            A Meticulous Approach to Engineered Excellence
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
            Structured, transparent, and high-velocity sprints with zero scope creep.
          </Typography>
        </Box>

        {/* Timeline connector row (desktop) */}
        <Box sx={{ position: 'relative' }}>
          {/* Horizontal connector line */}
          <Box
            sx={{
              display: { xs: 'none', lg: 'block' },
              position: 'absolute',
              top: 28,
              left: '12.5%',
              right: '12.5%',
              height: '1px',
              bgcolor: '#e2e8f0',
              zIndex: 0,
            }}
          />

          <Grid container spacing={{ xs: 2, md: 2.5 }}>
            {steps.map((step, index) => (
              <Grid key={step.number} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0, height: '100%' }}>
                  {/* Step indicator (desktop timeline node) */}
                  <Box
                    sx={{
                      display: { xs: 'none', lg: 'flex' },
                      justifyContent: 'center',
                      mb: 2,
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        bgcolor: step.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        boxShadow: `0 4px 14px -3px ${step.color}80`,
                        border: '3px solid #f8fafc',
                      }}
                    >
                      {step.icon}
                    </Box>
                  </Box>

                  {/* Card */}
                  <Box
                    sx={{
                      p: { xs: 2.25, md: 2.75 },
                      borderRadius: '12px',
                      bgcolor: '#ffffff',
                      border: '1px solid #e8edf4',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.06)',
                      transition: 'all 0.22s ease',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: `0 12px 28px -6px ${step.color}28`,
                        borderColor: step.color + '40',
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        bgcolor: step.color,
                        borderRadius: '12px 12px 0 0',
                        opacity: 0,
                        transition: 'opacity 0.22s ease',
                      },
                      '&:hover::before': {
                        opacity: 1,
                      },
                    }}
                  >
                    {/* Mobile: icon inside card */}
                    <Box sx={{ display: { xs: 'flex', lg: 'none' }, alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '8px',
                          bgcolor: step.color + '14',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: step.color,
                        }}
                      >
                        {step.icon}
                      </Box>
                      <Typography variant="caption" sx={{ color: step.color, fontWeight: 800, letterSpacing: '0.06em', fontSize: '0.72rem' }}>
                        STEP {step.number}
                      </Typography>
                    </Box>

                    {/* Watermark number */}
                    <Typography
                      variant="h1"
                      sx={{
                        position: 'absolute',
                        bottom: -12,
                        right: 12,
                        fontWeight: 900,
                        color: step.color + '08',
                        fontSize: '5rem',
                        lineHeight: 1,
                        userSelect: 'none',
                        pointerEvents: 'none',
                      }}
                    >
                      {step.number}
                    </Typography>

                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a', mb: 0.25, fontSize: '0.95rem' }}>
                      {step.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: step.color, fontWeight: 700, mb: 1.25, display: 'block', fontSize: '0.75rem' }}>
                      {step.subtitle}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.65, fontSize: '0.85rem', flexGrow: 1 }}>
                      {step.description}
                    </Typography>

                    {/* Deliverables */}
                    <Box sx={{ pt: 1.5, borderTop: '1px solid #f1f5f9', mt: 'auto' }}>
                      <Typography variant="caption" sx={{ mb: 1, display: 'block', textTransform: 'uppercase', fontWeight: 800, color: '#64748b', letterSpacing: '0.06em', fontSize: '0.65rem' }}>
                        Deliverables
                      </Typography>
                      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                        {step.deliverables.map((del, i) => (
                          <Box key={i} component="li" sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                            <CheckCircle2 size={12} style={{ color: step.color, flexShrink: 0 }} />
                            <Typography variant="caption" sx={{ color: '#475569', fontSize: '0.78rem' }}>
                              {del}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
