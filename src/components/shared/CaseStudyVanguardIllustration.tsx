'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * CaseStudyVanguardIllustration
 * Unique SVG for Vanguard Global AI ETL Case Study
 * Features: 500k document parsing scanner, optical table reader, 99.8% precision badge
 */
export default function CaseStudyVanguardIllustration({ height = 170 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 150, sm: 170, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 340 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes vscan { 0%{transform:translateY(0)} 50%{transform:translateY(24px)} 100%{transform:translateY(0)} }
            @keyframes vpulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
            .vscan{animation:vscan 3s ease-in-out infinite;}
            .vpulse{animation:vpulse 2s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* ══ DOCUMENT RECONCILIATION STACK ══ */}
        <polygon points="170,40 240,70 170,100 100,70" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="100,70 170,100 170,115 100,85" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="240,70 170,100 170,115 240,85" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />

        {/* Optical Table Parsing Rows */}
        <line x1="125" y1="70" x2="165" y2="55" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" />
        <line x1="130" y1="80" x2="185" y2="60" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="140" y1="90" x2="205" y2="65" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />

        {/* Laser Scanner Bar */}
        <g className="vscan">
          <line x1="105" y1="65" x2="235" y2="65" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="170,65 165,60 175,60" fill="#10b981" />
        </g>

        {/* 99.8% Precision Badge */}
        <rect x="50" y="115" width="80" height="28" rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <text x="58" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">99.8% ACC</text>

        {/* 1.2s Triage Pill */}
        <rect x="210" y="115" width="75" height="28" rx="5" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
        <text x="220" y="133" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">1.2s SPEED</text>
      </svg>
    </Box>
  );
}
