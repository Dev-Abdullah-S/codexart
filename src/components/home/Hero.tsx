'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Button,
  Chip,
  Grid,
} from '@mui/material';
import {
  RocketLaunch,
  ArrowForward,
  AutoAwesome,
  CheckCircle,
} from '@mui/icons-material';
import Hero3DIllustration from '@/components/shared/Hero3DIllustration';

const clientLogos = [
  'VANGUARD',
  'NEXUS AI',
  'AURA LABS',
  'STRIPE ECOSYSTEM',
  'LINEAR PARTNER',
  'VERCEL ENTERPRISE',
  'CLOUDFLARE',
  'NOTION TEAM',
];

const typewriterPhrases = [
  'Scale Your Business.',
  'Automate Operations.',
  'Accelerate Revenue.',
  'Launch Modern SaaS.',
  'Engineer Excellence.',
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [currentText, setCurrentText] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentPhrase = typewriterPhrases[phraseIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && currentText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
    } else {
      const speed = isDeleting ? 45 : 85;
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? currentPhrase.substring(0, prev.length - 1)
            : currentPhrase.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex]);
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        minHeight: { xs: '88vh', md: '88vh' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        pt: { xs: 10, md: 12 },
        pb: { xs: 6, md: 8 },
        overflow: 'hidden',
        bgcolor: '#fafbff',
      }}
    >
      {/* Dot grid background */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          opacity: 0.5,
        }}
        className="dot-grid-bg"
      />

      {/* Soft glow blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: '5%',
          left: '5%',
          width: { xs: 320, md: 560 },
          height: { xs: 320, md: 560 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: { xs: 260, md: 440 },
          height: { xs: 260, md: 440 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.13) 0%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 5, lg: 7 }} sx={{ alignItems: 'center' }}>
          {/* Left Column */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {/* Badge */}
              <Box
                className="animate-fade-in-up"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  py: '5px',
                  px: '14px',
                  borderRadius: '999px',
                  bgcolor: 'rgba(79, 70, 229, 0.07)',
                  border: '1px solid rgba(79, 70, 229, 0.2)',
                  width: 'fit-content',
                }}
              >
                <AutoAwesome sx={{ fontSize: 14, color: 'primary.main' }} />
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 700, letterSpacing: '0.05em', color: '#4f46e5', textTransform: 'uppercase', fontSize: '0.7rem' }}
                >
                  Bespoke Software & Autonomous AI Studio
                </Typography>
              </Box>

              {/* Headline */}
              <Typography
                variant="h1"
                className="animate-fade-in-up delay-100"
                sx={{
                  fontSize: { xs: '2.1rem', sm: '2.85rem', md: '3.65rem' },
                  lineHeight: { xs: 1.18, md: 1.1 },
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  color: '#0f172a',
                }}
              >
                <Box component="span" sx={{ display: 'block' }}>
                  We Bridge{' '}
                  <Box component="span" sx={{
                    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    Code
                  </Box>{' '}
                  &{' '}
                  <Box component="span" sx={{
                    background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    Design
                  </Box>{' '}
                  to
                </Box>
                <Box
                  component="span"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: { xs: '1.25em', md: '1.2em' },
                    mt: { xs: 0.25, md: 0.5 },
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      color: '#0f172a',
                    }}
                  >
                    {currentText}
                  </Box>
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      display: 'inline-block',
                      width: { xs: '3px', md: '4px' },
                      height: { xs: '1.7rem', sm: '2.3rem', md: '3rem' },
                      ml: '4px',
                      borderRadius: '2px',
                      flexShrink: 0,
                      animation: 'googleCursorBlink 2.4s ease-in-out infinite',
                      '@keyframes googleCursorBlink': {
                        '0%, 20%': { opacity: 1, backgroundColor: '#4285F4' }, // Google Blue
                        '22%, 24%': { opacity: 0, backgroundColor: '#4285F4' },
                        '25%, 45%': { opacity: 1, backgroundColor: '#EA4335' }, // Google Red
                        '47%, 49%': { opacity: 0, backgroundColor: '#EA4335' },
                        '50%, 70%': { opacity: 1, backgroundColor: '#FBBC05' }, // Google Yellow
                        '72%, 74%': { opacity: 0, backgroundColor: '#FBBC05' },
                        '75%, 95%': { opacity: 1, backgroundColor: '#34A853' }, // Google Green
                        '97%, 99%': { opacity: 0, backgroundColor: '#34A853' },
                        '100%': { opacity: 1, backgroundColor: '#4285F4' },
                      },
                    }}
                  />
                </Box>
              </Typography>

              {/* Sub-headline */}
              <Typography
                variant="body1"
                className="animate-fade-in-up delay-200"
                sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, color: '#64748b', maxWidth: 560, lineHeight: 1.7 }}
              >
                CodexArt is a boutique digital studio crafting high-converting web apps,
                bespoke design systems, and autonomous AI engines for ambitious enterprises.
              </Typography>

              {/* CTAs */}
              <Box
                className="animate-fade-in-up delay-300"
                sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, pt: 0.5 }}
              >
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<RocketLaunch sx={{ fontSize: 18 }} />}
                    sx={{
                      py: 1.5,
                      px: 3.5,
                      fontWeight: 700,
                      borderRadius: '10px',
                      boxShadow: '0 8px 24px -4px rgba(79, 70, 229, 0.38)',
                    }}
                  >
                    Start a Project
                  </Button>
                </Link>
                <Link href="/work" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="outlined"
                    size="large"
                    endIcon={<ArrowForward sx={{ fontSize: 18 }} />}
                    sx={{
                      py: 1.5,
                      px: 3.5,
                      fontWeight: 600,
                      borderRadius: '10px',
                      borderColor: '#cbd5e1',
                      color: '#334155',
                      '&:hover': {
                        borderColor: '#4f46e5',
                        color: '#4f46e5',
                        bgcolor: 'rgba(79, 70, 229, 0.04)',
                      },
                    }}
                  >
                    View Our Work
                  </Button>
                </Link>
              </Box>

              {/* Trust bullets */}
              <Box
                className="animate-fade-in-up delay-400"
                sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2, sm: 3 }, pt: 1 }}
              >
                {['Fixed-Sprint Delivery', '100% IP & Source Ownership', 'Full-Stack AI Architecture'].map((txt) => (
                  <Box key={txt} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <CheckCircle sx={{ fontSize: 15, color: '#10b981' }} />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.8rem' }}>
                      {txt}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

            {/* Right Column: Interactive SVG Illustration */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box
              className="animate-scale-in delay-200"
              sx={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px -10px rgba(79, 70, 229, 0.18), 0 0 0 1px rgba(79, 70, 229, 0.1)',
                bgcolor: '#f0f0ff',
                transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': { transform: 'scale(1.015)' },
              }}
            >
              <Hero3DIllustration height={400} />
              {/* Floating bottom bar */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  right: 16,
                  p: '12px 16px',
                  borderRadius: '10px',
                  bgcolor: 'rgba(255,255,255,0.92)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(226, 232, 240, 0.7)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="caption" sx={{ color: '#4f46e5', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.65rem', display: 'block' }}>
                    Active Architecture Layer
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '0.85rem' }}>
                    Production-Grade SaaS & AI Platform
                  </Typography>
                </Box>
                <Chip
                  label="Live Studio"
                  size="small"
                  sx={{ bgcolor: '#4f46e5', color: '#fff', fontWeight: 700, fontSize: '0.65rem', height: 22 }}
                />
              </Box>
            </Box>

            {/* 3 Quick Stats below the image */}
            <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
              {[
                { value: '98%', label: 'Client Satisfaction' },
                { value: '140+', label: 'Projects Shipped' },
                { value: '$50M+', label: 'Revenue Generated' },
              ].map((stat) => (
                <Grid key={stat.label} size={{ xs: 4 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: '10px 8px',
                      borderRadius: '8px',
                      bgcolor: '#ffffff',
                      border: '1px solid #e8edf4',
                      boxShadow: '0 2px 8px -2px rgba(15, 23, 42, 0.06)',
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#4f46e5', fontSize: '1.1rem', lineHeight: 1.2 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.68rem', fontWeight: 600 }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        {/* Client Logo Marquee */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 4,
            borderTop: '1px solid #e8edf4',
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: '#94a3b8', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', mb: 3, display: 'block', textAlign: 'center', fontSize: '0.7rem' }}
          >
            Trusted by high-growth startups & visionary enterprises
          </Typography>
          {/* Marquee */}
          <Box sx={{ overflow: 'hidden', position: 'relative' }}>
            {/* Fade edges */}
            <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, background: 'linear-gradient(to right, #fafbff, transparent)', zIndex: 1, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, background: 'linear-gradient(to left, #fafbff, transparent)', zIndex: 1, pointerEvents: 'none' }} />
            <Box className="marquee-track">
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <Box
                  key={`${logo}-${i}`}
                  sx={{
                    px: 4,
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.75rem',
                      letterSpacing: '0.12em',
                      color: '#94a3b8',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {logo}
                  </Typography>
                  <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#e2e8f0', ml: 4, flexShrink: 0 }} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
