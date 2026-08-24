'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * CaseStudyNexusIllustration
 * Unique SVG for Nexus Multi-Tenant SaaS Command Center
 * Features: High-throughput real-time telemetry grid, sub-320ms latency nodes, edge caching map
 */
export default function CaseStudyNexusIllustration({ height = 170 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 150, sm: 170, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 340 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes nxpulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
            .nxpulse{animation:nxpulse 2s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ COMMAND CENTER METRIC SCREEN ══ */}
        <polygon points="170,30 255,65 170,105 85,65" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="85,65 170,105 170,122 85,82" fill="#0284c7" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="255,65 170,105 170,122 255,82" fill="#0369a1" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

        {/* Chart Sparkline on Screen */}
        <polyline points="110,65 135,55 155,75 185,50 215,60 230,45" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="230" cy="45" r="3" fill="#10b981" />

        {/* Callout pills */}
        <rect x="40" y="115" width="95" height="28" rx="5" fill="#0ea5e9" stroke="#0f172a" strokeWidth="1.5" />
        <text x="48" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">&lt;320ms P95</text>

        <rect x="205" y="115" width="95" height="28" rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <text x="213" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">+180% MRR</text>
      </svg>
    </Box>
  );
}
