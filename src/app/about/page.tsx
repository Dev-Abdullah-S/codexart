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
  Avatar,
  Card,
  Divider,
} from '@mui/material';
import {
  RocketLaunch,
  AutoAwesome,
  Code,
  Brush,
  Verified,
  Lightbulb,
  Terminal,
} from '@mui/icons-material';
import ManifestoIllustration from '@/components/shared/ManifestoIllustration';

const principles = [
  {
    number: '01',
    title: 'Code as Canvas (The "Tech Art" Manifesto)',
    description:
      'We reject the false dichotomy between engineering rigor and aesthetic beauty. Every line of backend code, database schema, and micro-animation is crafted with intentional artistry and architectural discipline.',
  },
  {
    number: '02',
    title: 'Sub-Second Deterministic Performance',
    description:
      'Aesthetics without performance is failure. We obsess over milliseconds, zero-layout-shift (CLS), and instantaneous edge execution so your users never wait.',
  },
  {
    number: '03',
    title: 'AI as a Native Structural Primitive',
    description:
      'We do not bolt AI on as an afterthought. We build platforms where intelligent agents, vector embeddings, and autonomous workflows are native architectural primitives from Day 1.',
  },
  {
    number: '04',
    title: 'Extreme Partner Accountability',
    description:
      'No bloated agency hierarchies or junior hand-offs. You partner directly with senior architects and elite designers who have founded, built, and exited venture-backed products.',
  },
];

const team = [
  {
    name: 'Alexander Sterling',
    role: 'Managing Partner & Principal Architect',
    bio: 'Former Staff Engineer at Stripe & Series-B CTO. Obsessed with distributed state, vector search, and edge computing.',
    avatar: 'AS',
    skills: ['System Design', 'LangGraph', 'Next.js', 'Distributed DBs'],
  },
  {
    name: 'Sophia Chen',
    role: 'Partner & Head of Design Systems',
    bio: 'Previously led design engineering squads at Figma and Linear. Pioneer in token-driven W3C design token standards.',
    avatar: 'SC',
    skills: ['Design Systems', 'Figma Tokens', 'MUI', 'Micro-Interactions'],
  },
  {
    name: 'Dr. Tariq Al-Mansoor',
    role: 'Lead AI Scientist & ML Engineer',
    bio: 'PhD in Distributed Machine Learning from Stanford. Specializes in multi-agent autonomous consensus and low-latency RAG.',
    avatar: 'TA',
    skills: ['PyTorch', 'vLLM', 'Agentic Workflows', 'CUDA'],
  },
];

const milestones = [
  { year: '2021', title: 'Studio Founded', detail: 'Launched with a mission to bridge engineering precision and UI craftsmanship for high-growth tech.' },
  { year: '2023', title: '$25M+ Generated', detail: 'Helped 30+ client startups scale to Series A & B funding rounds.' },
  { year: '2024', title: 'AI Studio Expansion', detail: 'Pioneered autonomous multi-agent pipelines and private VPC LLM fine-tuning.' },
  { year: '2026', title: '50+ Global Launches', detail: 'Trusted partner for enterprise leaders and high-velocity startups worldwide.' },
];

export default function AboutPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 740, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Chip
            label="THE CODEXART STORY & VISION"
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
            The Intersection of <span className="gradient-text">Engineering Precision</span> & Creative Execution
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem', lineHeight: 1.65 }}>
            We are an elite boutique digital studio dedicated to the &quot;Tech Art&quot; philosophy. We don’t just build software;
            we craft digital experiences where every line of code serves a refined aesthetic purpose.
          </Typography>
        </Box>

        {/* Narrative & High-Tech 3D Image */}
        <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'center', mb: { xs: 6, md: 8 } }}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
                Born Out of Frustration with Cookie-Cutter Agencies
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Most agencies force a painful compromise: creative shops deliver visually dazzling mockups that crash under scale,
                while traditional software consultancies build robust backends wrapped in uninspired, clunky interfaces.
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                CodexArt was founded to eliminate this divide. We combine the architectural discipline of Silicon Valley staff engineers
                with the meticulous craftsmanship of world-class product designers.
              </Typography>
              <Box sx={{ pt: 1 }}>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button variant="contained" color="primary" size="medium" startIcon={<RocketLaunch />} sx={{ py: 1.25, px: 3, fontWeight: 700, borderRadius: 2 }}>
                    Work Directly with Our Partners
                  </Button>
                </Link>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                borderRadius: '14px',
                overflow: 'hidden',
                boxShadow: '0 12px 32px -8px rgba(79, 70, 229, 0.12)',
                border: '1px solid #e8edf4',
                bgcolor: '#faf5ff',
                p: { xs: 1, md: 2 },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ManifestoIllustration height={300} />
            </Box>
          </Grid>
        </Grid>

        {/* 4 Core Principles / Manifesto */}
        <Box id="principles" sx={{ mb: { xs: 6, md: 8 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 660, mx: 'auto', mb: 5 }}>
            <Chip label="OUR PHILOSOPHY" size="small" color="primary" sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }} />
            <Typography variant="h2" gutterBottom sx={{ fontWeight: 800, letterSpacing: "-0.03em", fontSize: { xs: '1.5rem', md: '2rem' } }}>
              The 4 Pillars of Tech Art
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
              The foundational convictions that guide every sprint, architecture diagram, and release.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {principles.map((item, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6 }}>
                <Card
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    borderRadius: '14px',
                    bgcolor: '#ffffff',
                    border: '1px solid #e8edf4',
                    boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.05)',
                    height: '100%',
                    transition: 'all 0.22s ease',
                    '&:hover': {
                      borderColor: '#c7d2fe',
                      boxShadow: '0 8px 24px -4px rgba(79, 70, 229, 0.1)',
                      transform: 'translateY(-2px)',
                    },
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    position: 'relative',
                  }}
                >
                  <Typography variant="h4" color="primary.main" sx={{ opacity: 0.25, fontWeight: 900 }}>
                    {item.number}
                  </Typography>
                  <Typography variant="h6" color="text.primary" sx={{ fontWeight: 800 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, fontSize: '0.85rem' }}>
                    {item.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Studio Leadership */}
        <Box id="team" sx={{ mb: { xs: 6, md: 8 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 660, mx: 'auto', mb: 5 }}>
            <Chip label="PARTNER LEADERSHIP" size="small" color="primary" sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }} />
            <Typography variant="h2" gutterBottom sx={{ fontWeight: 800, letterSpacing: "-0.03em", fontSize: { xs: '1.5rem', md: '2rem' } }}>
              Meet Your Lead Architects
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
              Senior engineering and design partners directly involved in your codebase from day one.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {team.map((member, i) => (
              <Grid key={i} size={{ xs: 12, md: 4 }}>
                <Card
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#0f172a'),
                  }}
                >
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: 'primary.main',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                    }}
                  >
                    {member.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>
                      {member.name}
                    </Typography>
                    <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700, display: "block" }}>
                      {member.role}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, flexGrow: 1 }}>
                    {member.bio}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {member.skills.map((skill) => (
                      <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                    ))}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Milestones Timeline */}
        <Box sx={{ maxWidth: 880, mx: 'auto', mb: { xs: 8, md: 12 } }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip label="STUDIO TRAJECTORY" size="small" color="primary" sx={{ fontWeight: 800, mb: 1.5 }} />
            <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              Key Milestones & Growth
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {milestones.map((m, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#0f172a'),
                  border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
                  display: 'flex',
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  gap: 3,
                  flexDirection: { xs: 'column', sm: 'row' },
                }}
              >
                <Chip
                  label={m.year}
                  color="primary"
                  sx={{ fontWeight: 900, px: 1, height: 32, fontSize: '0.9rem' }}
                />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    {m.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {m.detail}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
