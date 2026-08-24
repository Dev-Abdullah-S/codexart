'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * CaseStudyFintechIllustration
 * Unique SVG for Stripe Fintech Conversion Engine Case Study
 * Features: Localized checkout routing, +34.6% conversion velocity, $3.8M revenue lift
 */
export default function CaseStudyFintechIllustration({ height = 170 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 150, sm: 170, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 340 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        {/* ══ STRIPE CHECKOUT FUNNEL CUBE ══ */}
        <polygon points="170,35 240,65 170,95 100,65" fill="#10b981" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="100,65 170,95 170,112 100,82" fill="#065f46" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="240,65 170,95 170,112 240,82" fill="#047857" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

        {/* Currency badge */}
        <circle cx="170" cy="65" r="10" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <text x="166" y="70" fontSize="13" fontWeight="900" fill="#10b981" fontFamily="sans-serif">$</text>

        {/* Metric Badges */}
        <rect x="40" y="115" width="105" height="28" rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <text x="48" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">+$3.8M REV</text>

        <rect x="195" y="115" width="105" height="28" rx="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
        <text x="203" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">+34.6% CRO</text>
      </svg>
    </Box>
  );
}
