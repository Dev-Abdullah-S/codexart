'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * BentoGrowthIllustration
 * Unique SVG for Bento Card 3 (Growth Engineering & Telemetry)
 */
export default function BentoGrowthIllustration({ height = 180 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 150, sm: 170, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 340 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes bg1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            .bg1{animation:bg1 4.2s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ TELEMETRY SPEED GAUGE & FUNNEL ══ */}
        <g className="bg1" style={{ transformOrigin: '170px 90px' }}>
          {/* 100/100 Lighthouse Dial */}
          <circle cx="110" cy="95" r="32" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="160" strokeDashoffset="20" strokeLinecap="round" />
          <circle cx="110" cy="95" r="24" fill="rgba(16,185,129,0.06)" />
          <text x="96" y="99" fontSize="11" fontWeight="900" fill="#10b981" fontFamily="sans-serif">100</text>

          {/* Metric Lift Card */}
          <rect x="180" y="55" width="105" height="42" rx="6" fill="#ffffff" stroke="#e8edf4" strokeWidth="2" />
          <text x="190" y="75" fontSize="13" fontWeight="900" fill="#4f46e5" fontFamily="sans-serif">+34.6%</text>
          <text x="190" y="88" fontSize="8" fontWeight="600" fill="#64748b" fontFamily="sans-serif">Conversion Velocity</text>

          {/* A/B Test Arrow */}
          <polygon points="155,125 185,110 185,120 235,120 235,130 185,130 185,140" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      </svg>
    </Box>
  );
}
