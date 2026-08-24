'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Slider,
  Chip,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Divider,
} from '@mui/material';
import {
  Calculate,
  RocketLaunch,
  CheckCircle,
  Schedule,
  VerifiedUser,
  TrendingUp,
} from '@mui/icons-material';

const serviceOptions = [
  { id: 'web', label: 'Full-Stack Web App', basePrice: 9500, timeWeeks: 4 },
  { id: 'ai', label: 'AI Agent & LLM Automation', basePrice: 12000, timeWeeks: 5 },
  { id: 'design', label: 'Bespoke Design System', basePrice: 6500, timeWeeks: 3 },
  { id: 'growth', label: 'Growth Engine & Analytics', basePrice: 5000, timeWeeks: 2 },
];

const addOnOptions = [
  { id: 'auth', label: 'Enterprise SSO & RBAC (SAML/OAuth)', price: 2500, weeks: 1 },
  { id: 'realtime', label: 'Real-Time WebSockets & Collaborative Sync', price: 3500, weeks: 1.5 },
  { id: 'rag', label: 'Vector Database & Hybrid RAG Pipeline', price: 4500, weeks: 2 },
  { id: 'sla', label: '24/7 Dedicated SLA & Post-Launch Support', price: 2000, weeks: 0 },
];

export default function InteractiveEstimator() {
  const [selectedServices, setSelectedServices] = React.useState<string[]>(['web', 'design']);
  const [selectedAddons, setSelectedAddons] = React.useState<string[]>(['auth']);
  const [scaleFactor, setScaleFactor] = React.useState<number>(1); // 1 = Startup/MVP, 2 = Growth/Scale, 3 = Enterprise

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculations
  const baseServiceCost = selectedServices.reduce((sum, id) => {
    const s = serviceOptions.find((item) => item.id === id);
    return sum + (s ? s.basePrice : 0);
  }, 0);

  const addonCost = selectedAddons.reduce((sum, id) => {
    const a = addOnOptions.find((item) => item.id === id);
    return sum + (a ? a.price : 0);
  }, 0);

  const multiplier = scaleFactor === 1 ? 1 : scaleFactor === 2 ? 1.45 : 2.1;
  const estimatedCost = Math.round((baseServiceCost * multiplier + addonCost) / 500) * 500;

  const totalWeeks = Math.max(
    3,
    Math.round(
      (selectedServices.reduce((sum, id) => {
        const s = serviceOptions.find((item) => item.id === id);
        return sum + (s ? s.timeWeeks : 0);
      }, 0) *
        (scaleFactor === 1 ? 0.75 : scaleFactor === 2 ? 1 : 1.3) +
        selectedAddons.reduce((sum, id) => {
          const a = addOnOptions.find((item) => item.id === id);
          return sum + (a ? a.weeks : 0);
        }, 0))
    )
  );

  return (
    <Box
      component="section"
      id="estimator"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#070b14'),
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', maxWidth: 740, mx: 'auto', mb: { xs: 6, md: 8 } }}>
          <Chip
            label="TRANSPARENT PRICING"
            size="small"
            color="primary"
            sx={{ fontWeight: 800, mb: 1.5 }}
          />
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 2,
            }}
          >
            Interactive Project Cost & Scope Estimator
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem' }}>
            Configure your deliverables to receive a real-time estimate of timeline, squad allocation, and investment.
          </Typography>
        </Box>

        {/* Main Estimator Card */}
        <Box
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4.5 },
            borderRadius: 2,
            bgcolor: (theme) => (theme.palette.mode === 'light' ? '#f8fafc' : '#0f172a'),
            border: (theme) =>
              `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: (theme) =>
              theme.palette.mode === 'light'
                ? '0 10px 30px -5px rgba(15, 23, 42, 0.06)'
                : '0 10px 30px -5px rgba(0, 0, 0, 0.6)',
          }}
        >
          <Grid container spacing={{ xs: 4, lg: 5 }}>
            {/* Left Column: Configurator Steps */}
            <Grid size={{ xs: 12, md: 7 }}>
              {/* Step 1: Select Services */}
              <Box sx={{ mb: 3.5 }}>
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 800 }}>
                  1. Select Core Pillars Needed
                </Typography>
                <Grid container spacing={1.5}>
                  {serviceOptions.map((opt) => {
                    const isSelected = selectedServices.includes(opt.id);
                    return (
                      <Grid key={opt.id} size={{ xs: 12, sm: 6 }}>
                        <Box
                          onClick={() => toggleService(opt.id)}
                          sx={{
                            p: 1.5,
                            borderRadius: 1.5,
                            border: `1.5px solid ${
                              isSelected ? '#4f46e5' : 'rgba(125,125,125,0.2)'
                            }`,
                            bgcolor: isSelected
                              ? (theme) =>
                                  theme.palette.mode === 'light'
                                    ? 'rgba(79, 70, 229, 0.06)'
                                    : 'rgba(99, 102, 241, 0.15)'
                              : 'transparent',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                            {opt.label}
                          </Typography>
                          {isSelected && <CheckCircle sx={{ fontSize: 16, color: 'primary.main' }} />}
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>

              {/* Step 2: Project Scale */}
              <Box sx={{ mb: 3.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    2. Scale & Complexity Tier
                  </Typography>
                  <Chip
                    label={scaleFactor === 1 ? 'Startup / MVP' : scaleFactor === 2 ? 'Growth / Scale' : 'Enterprise / High-Throughput'}
                    size="small"
                    color="primary"
                    sx={{ fontWeight: 700, height: 22, fontSize: '0.65rem' }}
                  />
                </Box>
                <Slider
                  value={scaleFactor}
                  min={1}
                  max={3}
                  step={1}
                  marks={[
                    { value: 1, label: 'MVP (0–1)' },
                    { value: 2, label: 'Growth Scale' },
                    { value: 3, label: 'Enterprise Platform' },
                  ]}
                  onChange={(_, val) => setScaleFactor(val as number)}
                  sx={{ color: 'primary.main', mt: 1 }}
                />
              </Box>

              {/* Step 3: Add-on Capabilities */}
              <Box>
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 800 }}>
                  3. Advanced Architecture Add-ons
                </Typography>
                <FormGroup>
                  <Grid container spacing={1}>
                    {addOnOptions.map((addon) => {
                      const isChecked = selectedAddons.includes(addon.id);
                      return (
                        <Grid key={addon.id} size={12}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={isChecked}
                                onChange={() => toggleAddon(addon.id)}
                                color="primary"
                                size="small"
                              />
                            }
                            label={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: 2 }}>
                                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                                  {addon.label}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                                  +${addon.price.toLocaleString()}
                                </Typography>
                              </Box>
                            }
                            sx={{ width: '100%', m: 0 }}
                          />
                        </Grid>
                      );
                    })}
                  </Grid>
                </FormGroup>
              </Box>
            </Grid>

            {/* Right Column: Dynamic Quote Output Card */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#141d33'),
                  border: '1px solid rgba(79, 70, 229, 0.3)',
                  boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  height: '100%',
                }}
              >
                <Box>
                  <Typography variant="caption" color="primary.main" sx={{ fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: '0.7rem' }}>
                    Estimated Investment
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      color: 'text.primary',
                      letterSpacing: '-0.04em',
                      mt: 0.5,
                    }}
                  >
                    ${estimatedCost.toLocaleString()}
                    <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1, fontWeight: 500 }}>
                      USD
                    </Typography>
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    *Fixed price guarantee with zero surprise billings.
                  </Typography>
                </Box>

                <Divider />

                {/* Timeline & Squad */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Schedule sx={{ color: 'primary.main' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: "block" }}>
                        Estimated Delivery
                      </Typography>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                        {totalWeeks} Weeks (2-Week Sprints)
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <VerifiedUser sx={{ color: 'success.main' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: "block" }}>
                        Included Guarantee
                      </Typography>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                        100% IP Ownership & 30-Day SLA Warranty
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Divider />

                {/* Call to Action */}
                <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Link
                    href={{
                      pathname: '/contact',
                      query: {
                        services: selectedServices.join(','),
                        scale: scaleFactor,
                        estimate: estimatedCost,
                      },
                    }}
                    style={{ textDecoration: 'none' }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      size="large"
                      startIcon={<RocketLaunch />}
                      sx={{ py: 1.5, fontWeight: 700, borderRadius: 2 }}
                    >
                      Lock In This Estimate & Scope
                    </Button>
                  </Link>
                  <Typography variant="caption" color="text.secondary" sx={{ textAlign: "center", display: "block" }}>
                    Book a free 30-minute architectural consultation with our Lead Partner.
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
