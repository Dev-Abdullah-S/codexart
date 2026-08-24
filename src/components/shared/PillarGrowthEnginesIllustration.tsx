'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * PillarGrowthEnginesIllustration
 * Unique SVG for Services Pillar 4: Digital Growth Engines & Telemetry
 * Features: Programmatic SEO edge engine, PostHog telemetry cohorts, Core Web Vitals 100/100
 */
export default function PillarGrowthEnginesIllustration({ height = 260 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes pge1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
            .pge1{animation:pge1 4s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ GROWTH FLYWHEEL & CONVERSION ENGINE ══ */}
        <g className="pge1" style={{ transformOrigin: '220px 130px' }}>
          <polygon points="220,70 300,105 220,140 140,105" fill="#10b981" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="140,105 220,140 220,165 140,130" fill="#065f46" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="300,105 220,140 220,165 300,130" fill="#047857" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Lift Pill */}
          <rect x="165" y="180" width="110" height="24" rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="173" y="196" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">PROG. SEO 100%</text>
        </g>
      </svg>
    </Box>
  );
}
