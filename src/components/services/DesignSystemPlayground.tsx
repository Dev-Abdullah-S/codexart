'use client';

import * as React from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Slider,
  Switch,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
} from '@mui/material';
import {
  AutoAwesome,
  RocketLaunch,
  Palette,
  CheckCircle,
  Speed,
  Shield,
  Layers,
} from '@mui/icons-material';

const colorAccents = [
  { name: 'Electric Indigo', hex: '#4f46e5', glow: 'rgba(79, 70, 229, 0.35)' },
  { name: 'Emerald Vitality', hex: '#059669', glow: 'rgba(5, 150, 105, 0.35)' },
  { name: 'Violet Cyber', hex: '#7c3aed', glow: 'rgba(124, 58, 237, 0.35)' },
  { name: 'Cyan Horizon', hex: '#0284c7', glow: 'rgba(2, 132, 199, 0.35)' },
  { name: 'Rose Precision', hex: '#e11d48', glow: 'rgba(225, 29, 72, 0.35)' },
];

export default function DesignSystemPlayground() {
  const [selectedAccent, setSelectedAccent] = React.useState(colorAccents[0]);
  const [borderRadius, setBorderRadius] = React.useState<number>(12);
  const [switchActive, setSwitchActive] = React.useState<boolean>(true);
  const [sliderVal, setSliderVal] = React.useState<number>(75);

  return (
    <Box
      sx={{
        p: { xs: 3, sm: 5, md: 6 },
        borderRadius: 2.5,
        bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#0f172a'),
        border: `2px solid ${selectedAccent.hex}`,
        boxShadow: `0 20px 50px -10px ${selectedAccent.glow}`,
        transition: 'all 0.3s ease',
        mb: { xs: 8, md: 10 },
      }}
    >
      <Box sx={{ textAlign: 'center', maxWidth: 740, mx: 'auto', mb: 6 }}>
        <Chip
          label="LIVE COMPONENT PLAYGROUND"
          size="small"
          sx={{
            bgcolor: selectedAccent.hex,
            color: '#ffffff',
            fontWeight: 800,
            mb: 1.5,
            transition: 'background-color 0.3s ease',
          }}
        />
        <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 1.5 }}>
          Interactive Design System Token Engine
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Test our tokenized component primitives in real-time. Switch color accents and corner radii below to see
          how our design systems adapt dynamically.
        </Typography>
      </Box>

      {/* Controller Bar */}
      <Grid container spacing={3} sx={{ mb: 5, p: 3, borderRadius: 3, bgcolor: (theme) => (theme.palette.mode === 'light' ? '#f8fafc' : '#141d33') }}>
        {/* Accent Selector */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block', mb: 1, textTransform: 'uppercase' }}>
            Choose Brand Accent Token:
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            {colorAccents.map((acc) => (
              <Box
                key={acc.hex}
                onClick={() => setSelectedAccent(acc)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  border: `2px solid ${selectedAccent.hex === acc.hex ? acc.hex : 'transparent'}`,
                  bgcolor: selectedAccent.hex === acc.hex ? 'rgba(255,255,255,0.1)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: acc.hex }} />
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {acc.name}
                </Typography>
              </Box>
            ))}
          </Box>
        </Grid>

        {/* Radius Slider */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
              Tokenized Border Radius:
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 800, color: selectedAccent.hex }}>
              {borderRadius}px
            </Typography>
          </Box>
          <Slider
            value={borderRadius}
            min={0}
            max={24}
            step={2}
            onChange={(_, val) => setBorderRadius(val as number)}
            sx={{ color: selectedAccent.hex }}
          />
        </Grid>
      </Grid>

      {/* Live Component Gallery Preview */}
      <Grid container spacing={3}>
        {/* Component 1: Action Buttons & Badges */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: '100%',
              borderRadius: `${borderRadius}px`,
              border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Primary &amp; Ghost Buttons
            </Typography>
            <Button
              variant="contained"
              fullWidth
              startIcon={<RocketLaunch />}
              sx={{
                bgcolor: selectedAccent.hex,
                borderRadius: `${borderRadius}px`,
                fontWeight: 700,
                '&:hover': { bgcolor: selectedAccent.hex, filter: 'brightness(0.9)' },
              }}
            >
              Primary Action Button
            </Button>
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderColor: selectedAccent.hex,
                color: selectedAccent.hex,
                borderRadius: `${borderRadius}px`,
                fontWeight: 700,
                '&:hover': { borderColor: selectedAccent.hex, bgcolor: 'rgba(79,70,229,0.05)' },
              }}
            >
              Outlined Variant
            </Button>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 'auto' }}>
              <Chip
                label="Active Status"
                size="small"
                sx={{ bgcolor: selectedAccent.hex, color: '#ffffff', fontWeight: 700, borderRadius: `${borderRadius / 2}px` }}
              />
              <Chip
                label="WCAG AAA"
                size="small"
                variant="outlined"
                sx={{ borderColor: selectedAccent.hex, color: selectedAccent.hex, fontWeight: 700, borderRadius: `${borderRadius / 2}px` }}
              />
            </Box>
          </Paper>
        </Grid>

        {/* Component 2: Inputs & Selection Controls */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: '100%',
              borderRadius: `${borderRadius}px`,
              border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Input Primitives &amp; Toggles
            </Typography>
            <TextField
              size="small"
              fullWidth
              defaultValue="enterprise@brand.com"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: `${borderRadius}px`,
                  '&.Mui-focused fieldset': {
                    borderColor: selectedAccent.hex,
                  },
                },
              }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Real-Time State Sync
              </Typography>
              <Switch
                checked={switchActive}
                onChange={(e) => setSwitchActive(e.target.checked)}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': {
                    color: selectedAccent.hex,
                    '& + .MuiSwitch-track': {
                      backgroundColor: selectedAccent.hex,
                    },
                  },
                }}
              />
            </Box>
            <Box sx={{ mt: 'auto' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Confidence Score
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 800, color: selectedAccent.hex }}>
                  {sliderVal}%
                </Typography>
              </Box>
              <Slider
                value={sliderVal}
                onChange={(_, val) => setSliderVal(val as number)}
                sx={{ color: selectedAccent.hex }}
              />
            </Box>
          </Paper>
        </Grid>

        {/* Component 3: Stat & Card Tile */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: '100%',
              borderRadius: `${borderRadius}px`,
              border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
              bgcolor: (theme) => (theme.palette.mode === 'light' ? 'rgba(79, 70, 229, 0.03)' : 'rgba(255,255,255,0.02)'),
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: `${borderRadius / 2}px`,
                  bgcolor: selectedAccent.hex,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Speed fontSize="small" />
              </Box>
              <Chip
                label="99.9% Reliable"
                size="small"
                sx={{
                  fontWeight: 800,
                  bgcolor: 'rgba(16, 185, 129, 0.1)',
                  color: '#10b981',
                  borderRadius: `${borderRadius / 2}px`,
                }}
              />
            </Box>

            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, color: selectedAccent.hex, letterSpacing: '-0.02em' }}>
                4.2x Faster
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>
                Engineering delivery acceleration with CodexArt token architecture.
              </Typography>
            </Box>

            <Box sx={{ pt: 1, borderTop: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}` }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CheckCircle sx={{ fontSize: 14, color: selectedAccent.hex }} />
                Synchronized across Web, Mobile &amp; Figma
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
