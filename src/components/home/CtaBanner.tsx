'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
} from '@mui/material';
import {
  RocketLaunch,
  East,
  CheckCircle,
} from '@mui/icons-material';

export default function CtaBanner() {
  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 8 }, position: 'relative', overflow: 'hidden' }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            p: { xs: 3, sm: 4.5, md: 5.5 },
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #4f46e5 100%)',
            color: '#ffffff',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 50px -10px rgba(79, 70, 229, 0.4)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {/* Animated shimmer overlay */}
          <Box
            className="shimmer-bg"
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: 0.5,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
          {/* Glow orb */}
          <Box
            sx={{
              position: 'absolute',
              top: '-40%',
              right: '-10%',
              width: 500,
              height: 500,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
              filter: 'blur(60px)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
          {/* Dot grid */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          <Grid container spacing={3} sx={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '1.5rem', sm: '1.9rem', md: '2.4rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  mb: 1.25,
                  lineHeight: 1.15,
                }}
              >
                Ready to Build Your High-Converting Digital Engine?
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '0.95rem', md: '1.05rem' },
                  color: 'rgba(255,255,255,0.8)',
                  maxWidth: 620,
                  mb: 2.5,
                  lineHeight: 1.65,
                }}
              >
                Let's explore how CodexArt can accelerate your product roadmap, engineer intelligent AI automation,
                and transform your user experience with precision.
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}>
                {['Free Architectural Review', '48-Hour Guaranteed Proposal', 'NDA Protected & 100% IP Handover'].map((item) => (
                  <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <CheckCircle sx={{ fontSize: 15, color: '#34d399' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem' }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            <Grid size={{ xs: 12, lg: 4 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    startIcon={<RocketLaunch sx={{ fontSize: 17 }} />}
                    sx={{
                      py: 1.4,
                      fontSize: '0.925rem',
                      fontWeight: 800,
                      borderRadius: '10px',
                      bgcolor: '#ffffff',
                      color: '#312e81',
                      boxShadow: '0 8px 22px rgba(0,0,0,0.18)',
                      '&:hover': {
                        bgcolor: '#f1f5f9',
                        boxShadow: '0 12px 28px rgba(0,0,0,0.22)',
                      },
                    }}
                  >
                    Start a Project Now
                  </Button>
                </Link>

                <Link href="/ai-solutions" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    size="medium"
                    endIcon={<East sx={{ fontSize: 16 }} />}
                    sx={{
                      py: 1.25,
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      borderRadius: '10px',
                      borderColor: 'rgba(255,255,255,0.35)',
                      color: '#ffffff',
                      '&:hover': {
                        borderColor: '#ffffff',
                        bgcolor: 'rgba(255,255,255,0.08)',
                        boxShadow: 'none',
                      },
                    }}
                  >
                    Explore AI Solutions
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
