'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Chip,
  Grid,
} from '@mui/material';
import {
  X as CloseIcon,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

export interface CaseStudyData {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  metrics: { label: string; value: string }[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  liveUrl?: string;
}

interface CaseStudyModalProps {
  open: boolean;
  onClose: () => void;
  caseStudy: CaseStudyData | null;
}

export default function CaseStudyModal({ open, onClose, caseStudy }: CaseStudyModalProps) {
  if (!caseStudy) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 2.5,
            bgcolor: (theme: any) => (theme.palette.mode === 'light' ? '#ffffff' : '#0f172a'),
            backgroundImage: 'none',
            overflow: 'hidden',
          },
        },
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', height: { xs: 220, md: 320 } }}>
        <Image
          src={caseStudy.image}
          alt={caseStudy.title}
          fill
          className="object-cover"
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.3) 60%, transparent 100%)',
          }}
        />
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            bgcolor: 'rgba(0,0,0,0.5)',
            color: 'white',
            backdropFilter: 'blur(8px)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
          }}
        >
          <CloseIcon size={20} />
        </IconButton>

        <Box sx={{ position: 'absolute', bottom: 20, left: 24, right: 24 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
            <Chip
              label={caseStudy.category}
              size="small"
              sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 700 }}
            />
            <Chip
              label={caseStudy.client}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(4px)' }}
            />
          </Box>
          <Typography variant="h4" sx={{ color: 'white', fontWeight: 800 }}>
            {caseStudy.title}
          </Typography>
        </Box>
      </Box>

      <DialogContent sx={{ p: { xs: 3, md: 4 } }}>
        {/* Metrics Grid */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {caseStudy.metrics.map((metric, i) => (
            <Grid key={i} size={{ xs: 6, sm: 3 }}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: (theme) => (theme.palette.mode === 'light' ? '#f1f5f9' : '#1e293b'),
                  border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.06)'}`,
                  textAlign: 'center',
                }}
              >
                <Typography variant="h5" color="primary.main" sx={{ fontWeight: 800 }}>
                  {metric.value}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {metric.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Narrative */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Executive Summary
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {caseStudy.summary}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="subtitle1" color="error.main" gutterBottom sx={{ fontWeight: 700 }}>
                The Challenge
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {caseStudy.challenge}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="subtitle1" color="primary.main" gutterBottom sx={{ fontWeight: 700 }}>
                The Solution &amp; Architecture
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {caseStudy.solution}
              </Typography>
            </Grid>
          </Grid>

          <Box>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Measurable Business Results
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {caseStudy.results.map((res, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                  <span>{res}</span>
                </li>
              ))}
            </Box>
          </Box>

          {/* Tech Stack */}
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1, textTransform: 'uppercase', fontWeight: 700 }}>
              Technologies &amp; Frameworks
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {caseStudy.techStack.map((tech) => (
                <Chip
                  key={tech}
                  label={tech}
                  size="small"
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
