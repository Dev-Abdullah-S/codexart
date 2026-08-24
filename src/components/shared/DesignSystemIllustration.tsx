'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * DesignSystemIllustration
 * Isometric SVG — layered component library, design tokens, Figma-style frames
 * Brand colors: indigo + violet + amber design tokens
 */
export default function DesignSystemIllustration({ height = 340 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 220, sm: 280, md: height } }}>
      <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes dfl1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
            @keyframes dfl2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes dfl3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-11px)} }
            @keyframes dpulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
            @keyframes dspin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
            .dfl1{animation:dfl1 4s ease-in-out infinite;}
            .dfl2{animation:dfl2 5.2s ease-in-out infinite 0.5s;}
            .dfl3{animation:dfl3 3.8s ease-in-out infinite 1s;}
            .dpulse{animation:dpulse 2.5s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* Dot grid background */}
        <pattern id="ddots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(124,58,237,0.1)" />
        </pattern>
        <rect width="480" height="360" fill="url(#ddots)" />

        {/* ══ STACKED COMPONENT LAYERS (main structure) ══ */}
        {/* Layer 4 — bottom */}
        <g>
          <polygon points="240,280 330,305 240,330 150,305" fill="#ddd6fe" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="150,305 240,330 240,345 150,320" fill="#7c3aed" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="330,305 240,330 240,345 330,320" fill="#6d28d9" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        </g>
        {/* Layer 3 */}
        <g>
          <polygon points="240,248 330,273 240,298 150,273" fill="#c4b5fd" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="150,273 240,298 240,313 150,288" fill="#7c3aed" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="330,273 240,298 240,313 330,288" fill="#6d28d9" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          {/* Button component on face */}
          <rect x="192" y="265" width="40" height="10" rx="5" fill="#4f46e5" stroke="#0f172a" strokeWidth="1" />
        </g>
        {/* Layer 2 */}
        <g>
          <polygon points="240,215 330,240 240,265 150,240" fill="#a78bfa" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="150,240 240,265 240,280 150,255" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="330,240 240,265 240,280 330,255" fill="#6d28d9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Input field on top face */}
          <rect x="200" y="232" width="55" height="10" rx="3" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
          <rect x="203" y="235" width="20" height="4" rx="1" fill="#7c3aed" />
        </g>
        {/* Layer 1 — top (featured) */}
        <g className="dfl1" style={{ transformOrigin: '240px 185px' }}>
          <polygon points="240,170 340,202 240,235 140,202" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="140,202 240,235 240,252 140,220" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="340,202 240,235 240,252 340,220" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Card component on face */}
          <rect x="190" y="192" width="65" height="26" rx="4" fill="#f5f3ff" stroke="#0f172a" strokeWidth="1.5" />
          <line x1="196" y1="199" x2="248" y2="199" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
          <line x1="196" y1="205" x2="240" y2="205" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="196" y1="211" x2="244" y2="211" stroke="#c4b5fd" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* ══ DESIGN TOKEN SWATCHES (top-left) ══ */}
        <g className="dfl2" style={{ transformOrigin: '95px 150px' }}>
          {/* Swatch stack */}
          {[
            { y: 175, fill: '#4f46e5', side: '#312e81' },
            { y: 162, fill: '#7c3aed', side: '#4c1d95' },
            { y: 149, fill: '#f59e0b', side: '#b45309' },
            { y: 136, fill: '#10b981', side: '#065f46' },
          ].map((s, i) => (
            <g key={i}>
              <polygon
                points={`95,${s.y - 12} 120,${s.y} 95,${s.y + 12} 70,${s.y}`}
                fill={s.fill} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round"
              />
              <polygon
                points={`70,${s.y} 95,${s.y + 12} 95,${s.y + 24} 70,${s.y + 12}`}
                fill={s.side} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round"
              />
              <polygon
                points={`120,${s.y} 95,${s.y + 12} 95,${s.y + 24} 120,${s.y + 12}`}
                fill={s.side} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round"
              />
            </g>
          ))}
        </g>

        {/* ══ FIGMA-STYLE FRAME (top-right) ══ */}
        <g className="dfl3" style={{ transformOrigin: '390px 130px' }}>
          {/* Frame outline */}
          <rect x="360" y="95" width="70" height="70" rx="4" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="5,3" />
          {/* Corner handles */}
          <rect x="357" y="92" width="8" height="8" rx="1" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <rect x="425" y="92" width="8" height="8" rx="1" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <rect x="357" y="160" width="8" height="8" rx="1" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <rect x="425" y="160" width="8" height="8" rx="1" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          {/* Inner content mockup */}
          <rect x="370" y="108" width="50" height="6" rx="3" fill="#7c3aed" />
          <rect x="370" y="120" width="40" height="4" rx="2" fill="#c4b5fd" />
          <rect x="370" y="130" width="45" height="4" rx="2" fill="#c4b5fd" />
          <rect x="370" y="146" width="22" height="10" rx="3" fill="#4f46e5" />
        </g>

        {/* ══ RULER / GRID TOOL (bottom-right) ══ */}
        <g className="dfl1" style={{ transformOrigin: '410px 260px' }}>
          <rect x="390" y="240" width="60" height="18" rx="3" fill="#fbbf24" stroke="#0f172a" strokeWidth="2" />
          {[0,10,20,30,40,50].map((x, i) => (
            <line key={i} x1={390 + x} y1="240" x2={390 + x} y2={i % 2 === 0 ? "246" : "244"} stroke="#0f172a" strokeWidth="1.5" />
          ))}
          {/* Depth sides */}
          <polygon points="390,258 450,258 450,264 390,264" fill="#d97706" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* ══ FLOATING TYPOGRAPHY SAMPLE ══ */}
        <g className="dfl2" style={{ transformOrigin: '80px 270px' }}>
          <rect x="55" y="255" width="70" height="50" rx="4" fill="#ffffff" stroke="#e8edf4" strokeWidth="2" />
          <text x="62" y="272" fontSize="9" fontWeight="800" fill="#0f172a" fontFamily="sans-serif">Aa</text>
          <line x1="62" y1="278" x2="118" y2="278" stroke="#c4b5fd" strokeWidth="1.5" />
          <line x1="62" y1="285" x2="110" y2="285" stroke="#e8edf4" strokeWidth="1" />
          <line x1="62" y1="291" x2="115" y2="291" stroke="#e8edf4" strokeWidth="1" />
          <line x1="62" y1="297" x2="108" y2="297" stroke="#e8edf4" strokeWidth="1" />
        </g>

        {/* ══ CONNECTOR LINES ══ */}
        <line x1="120" y1="163" x2="145" y2="200" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="360" y1="150" x2="340" y2="195" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="115" y1="255" x2="145" y2="270" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="390" y1="252" x2="335" y2="240" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5,4" />

        {/* ══ STATUS DOTS ══ */}
        <circle cx="55" cy="80" r="5" fill="#7c3aed" stroke="#0f172a" strokeWidth="1.5" className="dpulse" />
        <circle cx="425" cy="220" r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" className="dpulse" />
        <circle cx="55" cy="320" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="dpulse" />

        {/* ══ CHECKMARK BADGE ══ */}
        <g className="dfl3" style={{ transformOrigin: '400px 75px' }}>
          <circle cx="400" cy="75" r="16" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
          <polyline points="392,75 397,81 410,68" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </Box>
  );
}
