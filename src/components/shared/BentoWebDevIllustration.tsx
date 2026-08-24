'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * BentoWebDevIllustration
 * Unique SVG for Bento Card 2 (Web Development & Distributed Architecture)
 */
export default function BentoWebDevIllustration({ height = 180 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 150, sm: 170, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 340 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes bw1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes bwpulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
            .bw1{animation:bw1 4s ease-in-out infinite;}
            .bwpulse{animation:bwpulse 2s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ NEXT.JS 15 DISTRIBUTED EDGE SERVER ══ */}
        <g className="bw1" style={{ transformOrigin: '170px 90px' }}>
          {/* Server Unit 2 */}
          <polygon points="170,85 240,115 170,145 100,115" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="100,115 170,145 170,165 100,135" fill="#0369a1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="240,115 170,145 170,165 240,135" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="115" cy="123" r="3" fill="#10b981" className="bwpulse" />
          <circle cx="125" cy="120" r="3" fill="#38bdf8" className="bwpulse" />

          {/* Server Unit 1 (Top) */}
          <polygon points="170,45 240,75 170,105 100,75" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="100,75 170,105 170,122 100,92" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="240,75 170,105 170,122 240,92" fill="#0369a1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="115" cy="83" r="3" fill="#10b981" className="bwpulse" />

          {/* Next.js & Edge Badges */}
          <rect x="135" y="65" width="45" height="14" rx="3" fill="#0f172a" />
          <text x="141" y="75" fontSize="7" fontWeight="900" fill="#ffffff" fontFamily="monospace">Next.js 15</text>
        </g>

        {/* Edge Node Points */}
        <circle cx="50" cy="90" r="6" fill="#0ea5e9" stroke="#0f172a" strokeWidth="1.5" />
        <line x1="56" y1="90" x2="100" y2="105" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,2" />

        <circle cx="290" cy="90" r="6" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <line x1="240" y1="105" x2="284" y2="90" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3,2" />
      </svg>
    </Box>
  );
}
