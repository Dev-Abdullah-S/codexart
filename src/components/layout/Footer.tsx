'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Grid,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Divider,
} from '@mui/material';
import {
  AutoAwesome,
  Send,
  GitHub,
  LinkedIn,
  Twitter,
  Language,
  CheckCircle,
} from '@mui/icons-material';
import { useToast } from '@/context/ToastContext';

const footerLinks = {
  Solutions: [
    { label: 'Design Systems', href: '/services#design-systems' },
    { label: 'AI Automation', href: '/ai-solutions', badge: 'Hot' },
    { label: 'Full-Stack Web Apps', href: '/services#web-apps' },
    { label: 'Growth Engines', href: '/services#growth' },
    { label: 'AI ROI Calculator', href: '/ai-solutions#roi-calculator' },
  ],
  Studio: [
    { label: 'About CodexArt', href: '/about' },
    { label: 'Selected Work', href: '/work' },
    { label: 'Tech Art Manifesto', href: '/about#principles' },
    { label: 'Engineering Team', href: '/about#team' },
    { label: 'Start a Project', href: '/contact' },
  ],
};

export default function Footer() {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed to CodexArt Engineering Journal!', 'success');
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#f1f5f9',
        borderTop: '1px solid #e2e8f0',
        pt: { xs: 7, md: 9 },
        pb: 5,
        mt: 'auto',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 6 }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Logo */}
              <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '9px',
                    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    flexShrink: 0,
                  }}
                >
                  <AutoAwesome sx={{ fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', lineHeight: 1.2 }}>
                    CodexArt
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#4f46e5', fontWeight: 700, fontSize: '0.62rem', letterSpacing: '0.08em' }}>
                    DIGITAL STUDIO
                  </Typography>
                </Box>
              </Link>

              <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320, lineHeight: 1.7, fontSize: '0.875rem' }}>
                An elite digital studio bridging engineering precision and bespoke aesthetics.
                We craft high-converting web apps, scalable design systems, and AI automation engines.
              </Typography>

              {/* Availability badge & Phone */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    py: '6px',
                    px: '12px',
                    borderRadius: '999px',
                    bgcolor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    width: 'fit-content',
                  }}
                >
                  <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#10b981', boxShadow: '0 0 0 3px rgba(16,185,129,0.25)' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#334155', fontSize: '0.75rem' }}>
                    Q3/Q4 Sprint Capacity Open
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                  <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.78rem' }}>
                    Direct Line:
                  </Typography>
                  <Link href="tel:+923289651998" style={{ textDecoration: 'none' }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#4f46e5', fontSize: '0.8rem', '&:hover': { textDecoration: 'underline' } }}>
                      +92 328 9651998
                    </Typography>
                  </Link>
                </Box>
              </Box>

              {/* Social icons */}
              <Box sx={{ display: 'flex', gap: 0.75 }}>
                {[
                  { icon: <GitHub fontSize="small" />, label: 'GitHub' },
                  { icon: <LinkedIn fontSize="small" />, label: 'LinkedIn' },
                  { icon: <Twitter fontSize="small" />, label: 'Twitter' },
                  { icon: <Language fontSize="small" />, label: 'Website' },
                ].map(({ icon, label }) => (
                  <IconButton
                    key={label}
                    size="small"
                    aria-label={label}
                    sx={{
                      border: '1px solid #e2e8f0',
                      bgcolor: '#ffffff',
                      color: '#64748b',
                      width: 32,
                      height: 32,
                      transition: 'all 0.18s ease',
                      '&:hover': {
                        borderColor: '#4f46e5',
                        color: '#4f46e5',
                        bgcolor: 'rgba(79,70,229,0.05)',
                      },
                    }}
                  >
                    {icon}
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <Grid key={title} size={{ xs: 6, sm: 4, md: 2 }}>
              <Typography
                variant="caption"
                sx={{ mb: 2, display: 'block', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800, color: '#0f172a', fontSize: '0.7rem' }}
              >
                {title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#64748b',
                          fontSize: '0.86rem',
                          fontWeight: 500,
                          transition: 'color 0.15s ease',
                          '&:hover': { color: '#4f46e5' },
                        }}
                      >
                        {link.label}
                      </Typography>
                      {'badge' in link && link.badge && (
                        <Chip
                          label={link.badge}
                          size="small"
                          sx={{ height: 16, fontSize: '0.6rem', bgcolor: '#4f46e5', color: '#fff', fontWeight: 800 }}
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </Box>
            </Grid>
          ))}

          {/* Newsletter */}
          <Grid size={{ xs: 12, sm: 4, md: 4 }}>
            <Typography
              variant="caption"
              sx={{ mb: 2, display: 'block', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800, color: '#0f172a', fontSize: '0.7rem' }}
            >
              Engineering Journal
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.65, fontSize: '0.875rem' }}>
              Monthly breakdowns on high-scale web architecture, multi-agent AI patterns, and UI engineering.
            </Typography>

            {subscribed ? (
              <Box
                sx={{
                  p: '12px 16px',
                  borderRadius: '10px',
                  bgcolor: 'rgba(16,185,129,0.08)',
                  border: '1px solid rgba(16,185,129,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <CheckCircle sx={{ fontSize: 18, color: '#10b981' }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#065f46', fontSize: '0.82rem' }}>
                  You&apos;re subscribed! Check your inbox.
                </Typography>
              </Box>
            ) : (
              <Box component="form" onSubmit={handleSubscribe} sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  placeholder="Your work email"
                  type="email"
                  size="small"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  sx={{ bgcolor: '#ffffff', borderRadius: '8px' }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  sx={{ px: 2, minWidth: 44, borderRadius: '8px', flexShrink: 0 }}
                >
                  <Send sx={{ fontSize: 16 }} />
                </Button>
              </Box>
            )}
          </Grid>
        </Grid>

        <Divider sx={{ my: { xs: 5, md: 6 }, borderColor: '#e2e8f0' }} />

        {/* Bottom bar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} CodexArt Studio. All rights reserved. Built with Next.js & Material UI.
          </Typography>

          <Box sx={{ display: 'flex', gap: 3 }}>
            {[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms & Conditions', href: '/terms' },
              { label: 'Start a Project', href: '/contact' },
            ].map(({ label, href }) => (
              <Link key={label} href={href} style={{ textDecoration: 'none' }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#94a3b8',
                    fontSize: '0.78rem',
                    transition: 'color 0.15s ease',
                    '&:hover': { color: '#4f46e5' },
                  }}
                >
                  {label}
                </Typography>
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
