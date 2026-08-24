'use client';

import * as React from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Rating,
  Avatar,
  Chip,
} from '@mui/material';

const testimonials = [
  {
    quote:
      'CodexArt rebuilt our entire SaaS platform in 6 weeks. P95 latency dropped 68%, conversion climbed 34%. They are in a league of their own.',
    author: 'Marcus Vance',
    role: 'Chief Technology Officer',
    company: 'Nexus Cloud Systems',
    avatar: 'MV',
    avatarColor: '#4f46e5',
    rating: 5,
    highlight: '+180% MRR Growth',
  },
  {
    quote:
      'Their autonomous multi-agent pipeline automated 80%+ of our financial reconciliation. What took days is now real-time with zero errors.',
    author: 'Elena Rostova',
    role: 'VP of Product Engineering',
    company: 'Vanguard Global',
    avatar: 'ER',
    avatarColor: '#7c3aed',
    rating: 5,
    highlight: 'Saved $1.4M / Year',
  },
  {
    quote:
      'The design system CodexArt built revolutionized our frontend velocity. Four distributed teams now ship cohesive features 4x faster.',
    author: 'David Sterling',
    role: 'Founder & CEO',
    company: 'Aura Labs',
    avatar: 'DS',
    avatarColor: '#0ea5e9',
    rating: 5,
    highlight: '3.8x Dev Speed',
  },
];

export default function Testimonials() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 9 },
        bgcolor: '#f8fafc',
        position: 'relative',
        borderTop: '1px solid #e8edf4',
        borderBottom: '1px solid #e8edf4',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto', mb: { xs: 5, md: 6 } }}>
          <Chip
            label="EXECUTIVE ENDORSEMENTS"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.68rem' }}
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
            What Leaders Say About Us
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
            We partner with ambitious founders, CTOs, and engineering leaders who demand speed and excellence.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {testimonials.map((t, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  p: { xs: 2.5, md: 3 },
                  borderRadius: '12px',
                  bgcolor: '#ffffff',
                  border: '1px solid #e8edf4',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.06)',
                  transition: 'all 0.22s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 28px -6px rgba(79, 70, 229, 0.14)',
                    borderColor: '#c7d2fe',
                  },
                }}
              >
                {/* Rating + Result chip */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Rating value={t.rating} readOnly size="small" sx={{ color: '#f59e0b' }} />
                  <Chip
                    label={t.highlight}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(79, 70, 229, 0.08)',
                      color: '#4f46e5',
                      fontWeight: 800,
                      fontSize: '0.68rem',
                      height: 22,
                      border: '1px solid rgba(79, 70, 229, 0.15)',
                    }}
                  />
                </Box>

                {/* Quote */}
                <Typography
                  variant="body2"
                  sx={{
                    color: '#334155',
                    lineHeight: 1.7,
                    flexGrow: 1,
                    fontSize: '0.9rem',
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </Typography>

                {/* Author */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    pt: 1.5,
                    borderTop: '1px solid #f1f5f9',
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: t.avatarColor,
                      fontWeight: 800,
                      width: 34,
                      height: 34,
                      fontSize: '0.75rem',
                    }}
                  >
                    {t.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#0f172a', display: 'block', fontSize: '0.85rem' }}>
                      {t.author}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      {t.role},{' '}
                      <Box component="span" sx={{ color: '#4f46e5', fontWeight: 700 }}>
                        {t.company}
                      </Box>
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
