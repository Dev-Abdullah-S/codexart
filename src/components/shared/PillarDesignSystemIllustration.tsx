'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * PillarDesignSystemIllustration
 * Unique SVG for Services Pillar 2: UI/UX & Universal Design Systems
 * Features: W3C Token Hierarchy, 140+ Component Storybook suite, WCAG AAA accessibility
 */
export default function PillarDesignSystemIllustration({ height = 260 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes pds1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
            .pds1{animation:pds1 4.2s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ TOKEN ARCHITECTURE HIERARCHY ══ */}
        <g className="pds1" style={{ transformOrigin: '220px 130px' }}>
          {/* Base Layer */}
          <polygon points="220,130 300,160 220,190 140,160" fill="#ede9fe" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="140,160 220,190 220,205 140,175" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="300,160 220,190 220,205 300,175" fill="#6d28d9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Top Token Layer */}
          <polygon points="220,80 300,110 220,140 140,110" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="140,110 220,140 220,155 140,125" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="300,110 220,140 220,155 300,125" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

          {/* WCAG AAA Badge */}
          <rect x="180" y="60" width="80" height="22" rx="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="187" y="75" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">WCAG AAA</text>
        </g>
      </svg>
    </Box>
  );
}
