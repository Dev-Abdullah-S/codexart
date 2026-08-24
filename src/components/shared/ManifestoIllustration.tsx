'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * ManifestoIllustration
 * Isometric SVG — The Tech Art Philosophy: Code meets Canvas
 * Shows isometric laptop terminal merging with design palette, glowing bridge, precision diamond
 */
export default function ManifestoIllustration({ height = 300 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 220, sm: 260, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 480 340" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes mfl1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
            @keyframes mfl2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes mfl3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-11px)} }
            @keyframes mpulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
            @keyframes mdash { to{stroke-dashoffset:-18} }
            .mfl1{animation:mfl1 4s ease-in-out infinite;}
            .mfl2{animation:mfl2 4.8s ease-in-out infinite 0.6s;}
            .mfl3{animation:mfl3 3.6s ease-in-out infinite 0.2s;}
            .mpulse{animation:mpulse 2.2s ease-in-out infinite;}
            .mdash{stroke-dasharray:6,4;animation:mdash 1.2s linear infinite;}
          `}</style>
        </defs>

        {/* Dot pattern background */}
        <pattern id="mdots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(79,70,229,0.1)" />
        </pattern>
        <rect width="480" height="340" fill="url(#mdots)" />

        {/* ══ CENTRAL ARCHITECTURAL PEDESTAL ══ */}
        <polygon points="240,195 340,240 240,285 140,240" fill="#e0e7ff" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="140,240 240,285 240,305 140,260" fill="#4338ca" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="340,240 240,285 240,305 340,260" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

        {/* Pedestal Top Inset */}
        <polygon points="240,205 320,240 240,275 160,240" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" strokeLinejoin="round" />

        {/* ══ LEFT: CODE TERMINAL BLOCK (Isometric) ══ */}
        <g className="mfl1" style={{ transformOrigin: '150px 160px' }}>
          {/* Top face */}
          <polygon points="150,110 210,140 150,170 90,140" fill="#1e1b4b" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Left face */}
          <polygon points="90,140 150,170 150,210 90,180" fill="#0f172a" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Right face */}
          <polygon points="210,140 150,170 150,210 210,180" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Code lines on top */}
          <line x1="115" y1="135" x2="160" y2="120" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="120" y1="145" x2="175" y2="128" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="125" y1="155" x2="185" y2="135" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
          {/* Terminal label chip floating */}
          <rect x="95" y="90" width="48" height="18" rx="4" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
          <text x="102" y="103" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="monospace">&lt;CODE&gt;</text>
        </g>

        {/* ══ RIGHT: DESIGN PALETTE BLOCK (Isometric) ══ */}
        <g className="mfl2" style={{ transformOrigin: '330px 160px' }}>
          {/* Top face */}
          <polygon points="330,110 390,140 330,170 270,140" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Left face */}
          <polygon points="270,140 330,170 330,210 270,180" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Right face */}
          <polygon points="390,140 330,170 330,210 390,180" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Swatches on palette */}
          <circle cx="310" cy="135" r="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1" />
          <circle cx="330" cy="140" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="1" />
          <circle cx="350" cy="135" r="5" fill="#ec4899" stroke="#0f172a" strokeWidth="1" />
          {/* Design label chip floating */}
          <rect x="335" y="90" width="56" height="18" rx="4" fill="#7c3aed" stroke="#0f172a" strokeWidth="1.5" />
          <text x="342" y="103" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">CANVAS</text>
        </g>

        {/* ══ CENTRAL GLOWING FUSION SPHERE / CUBE ══ */}
        <g className="mfl3" style={{ transformOrigin: '240px 145px' }}>
          {/* Fusion Cube */}
          <polygon points="240,115 275,133 240,152 205,133" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="205,133 240,152 240,180 205,161" fill="#b45309" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="275,133 240,152 240,180 275,161" fill="#d97706" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Central Star / Spark */}
          <polygon points="240,123 243,131 251,133 243,136 240,144 237,136 229,133 237,131" fill="#ffffff" />
          {/* Fusion label */}
          <rect x="215" y="80" width="50" height="16" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <text x="220" y="92" fontSize="8" fontWeight="900" fill="#0f172a" fontFamily="sans-serif">TECH ART</text>
        </g>

        {/* ══ GLOWING BRIDGE CONNECTORS ══ */}
        <line x1="175" y1="155" x2="215" y2="140" stroke="#818cf8" strokeWidth="2.5" className="mdash" />
        <line x1="305" y1="155" x2="265" y2="140" stroke="#c4b5fd" strokeWidth="2.5" className="mdash" />

        {/* ══ FLOATING MANIFESTO BADGES ══ */}
        {/* Sub-second badge (bottom-left) */}
        <g className="mfl2" style={{ transformOrigin: '70px 240px' }}>
          <rect x="35" y="225" width="80" height="34" rx="6" fill="#ffffff" stroke="#e8edf4" strokeWidth="2" />
          <text x="43" y="242" fontSize="11" fontWeight="900" fill="#10b981" fontFamily="sans-serif">&lt;300ms</text>
          <text x="43" y="253" fontSize="8" fill="#64748b" fontFamily="sans-serif">P95 Speed</text>
        </g>

        {/* AI native badge (bottom-right) */}
        <g className="mfl1" style={{ transformOrigin: '400px 240px' }}>
          <rect x="360" y="225" width="85" height="34" rx="6" fill="#ffffff" stroke="#e8edf4" strokeWidth="2" />
          <text x="368" y="242" fontSize="11" fontWeight="900" fill="#4f46e5" fontFamily="sans-serif">AI-Native</text>
          <text x="368" y="253" fontSize="8" fill="#64748b" fontFamily="sans-serif">Architecture</text>
        </g>

        {/* ══ FLOATING DIAMOND ACCENT (top) ══ */}
        <g className="mfl3" style={{ transformOrigin: '240px 45px' }}>
          <polygon points="240,32 252,45 240,58 228,45" fill="#10b981" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="228,45 240,32 240,58" fill="#065f46" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* ══ STATUS PULSE DOTS ══ */}
        <circle cx="50" cy="80" r="5" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" className="mpulse" />
        <circle cx="430" cy="80" r="5" fill="#7c3aed" stroke="#0f172a" strokeWidth="1.5" className="mpulse" />
        <circle cx="240" cy="320" r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" className="mpulse" />
      </svg>
    </Box>
  );
}
