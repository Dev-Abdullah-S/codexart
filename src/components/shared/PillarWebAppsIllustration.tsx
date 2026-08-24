'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * PillarWebAppsIllustration
 * Unique SVG for Services Pillar 3: High-Performance Web Applications
 * Features: Next.js 15 App Router, sub-500ms P95 global edge network, Prisma Postgres clusters
 */
export default function PillarWebAppsIllustration({ height = 260 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes pw1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
            .pw1{animation:pw1 4s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ DISTRIBUTED ARCHITECTURE CLUSTER ══ */}
        <g className="pw1" style={{ transformOrigin: '220px 130px' }}>
          {/* Main App Engine Cube */}
          <polygon points="220,70 300,105 220,140 140,105" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="140,105 220,140 220,165 140,130" fill="#0369a1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="300,105 220,140 220,165 300,130" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Sub-500ms P95 Pill */}
          <rect x="165" y="180" width="110" height="24" rx="5" fill="#0ea5e9" stroke="#0f172a" strokeWidth="1.5" />
          <text x="173" y="196" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">SUB-500ms P95</text>
        </g>
      </svg>
    </Box>
  );
}
