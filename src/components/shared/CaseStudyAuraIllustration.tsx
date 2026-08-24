'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * CaseStudyAuraIllustration
 * Unique SVG for Aura Labs Design System Case Study
 * Features: 140+ reusable tokenized components, WCAG AAA badge, Storybook visual testing
 */
export default function CaseStudyAuraIllustration({ height = 170 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 150, sm: 170, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 340 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        {/* ══ TOKENIZED COMPONENT MATRIX ══ */}
        <polygon points="170,35 240,65 170,95 100,65" fill="#7c3aed" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="100,65 170,95 170,112 100,82" fill="#4c1d95" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="240,65 170,95 170,112 240,82" fill="#5b21b6" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

        {/* Inner Components */}
        <rect x="135" y="55" width="30" height="8" rx="4" fill="#ffffff" />
        <circle cx="185" cy="59" r="4" fill="#10b981" />
        <rect x="135" y="70" width="45" height="6" rx="2" fill="#c4b5fd" />

        {/* 140+ Components Badge */}
        <rect x="45" y="115" width="105" height="28" rx="5" fill="#7c3aed" stroke="#0f172a" strokeWidth="1.5" />
        <text x="53" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">140+ TOKENS</text>

        {/* 3.8x Speed Pill */}
        <rect x="195" y="115" width="105" height="28" rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <text x="203" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">3.8x VELOCITY</text>
      </svg>
    </Box>
  );
}
