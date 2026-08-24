'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * ProjectKickoffIllustration
 * Isometric SVG — Project Brief, Sprint Architecture, 48h SLA Guarantee
 * Shows isometric drafting board, sprint timeline cubes, NDA security shield, communication hub
 */
export default function ProjectKickoffIllustration({ height = 280 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 300" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes kfl1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
            @keyframes kfl2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes kfl3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
            @keyframes kpulse { 0%,100%{opacity:0.35} 50%{opacity:1} }
            @keyframes kdash { to{stroke-dashoffset:-16} }
            .kfl1{animation:kfl1 3.8s ease-in-out infinite;}
            .kfl2{animation:kfl2 4.6s ease-in-out infinite 0.7s;}
            .kfl3{animation:kfl3 3.4s ease-in-out infinite 0.3s;}
            .kpulse{animation:kpulse 2.2s ease-in-out infinite;}
            .kdash{stroke-dasharray:6,4;animation:kdash 1.1s linear infinite;}
          `}</style>
        </defs>

        {/* Subtle grid */}
        <pattern id="kdots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(79,70,229,0.1)" />
        </pattern>
        <rect width="440" height="300" fill="url(#kdots)" />

        {/* ══ ISOMETRIC BLUEPRINT DRAFTING BOARD (Base) ══ */}
        <polygon points="220,150 320,195 220,240 120,195" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="120,195 220,240 220,258 120,213" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="320,195 220,240 220,258 320,213" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

        {/* Inner Blueprint Paper */}
        <polygon points="220,160 305,198 220,232 135,198" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Blueprint Grid & Architecture lines */}
        <line x1="160" y1="190" x2="210" y2="170" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="3,2" />
        <line x1="170" y1="202" x2="250" y2="175" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="3,2" />
        <line x1="190" y1="215" x2="270" y2="185" stroke="#34d399" strokeWidth="2" />
        <rect x="210" y="190" width="22" height="12" rx="2" fill="#4f46e5" stroke="#818cf8" strokeWidth="1" />

        {/* ══ SPRINT 1 CUBE (top-left) ══ */}
        <g className="kfl1" style={{ transformOrigin: '110px 110px' }}>
          <polygon points="110,85 145,103 110,122 75,103" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="75,103 110,122 110,145 75,126" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="145,103 110,122 110,145 145,126" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Sprint tag */}
          <rect x="85" y="65" width="50" height="16" rx="3" fill="#7c3aed" stroke="#0f172a" strokeWidth="1.5" />
          <text x="91" y="77" fontSize="8" fontWeight="800" fill="#ffffff" fontFamily="sans-serif">SPRINT 01</text>
        </g>

        {/* ══ 48H SLA STOPWATCH BADGE (top-right) ══ */}
        <g className="kfl2" style={{ transformOrigin: '330px 110px' }}>
          {/* Clock Circle */}
          <circle cx="330" cy="110" r="28" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="330" cy="110" r="23" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
          {/* Clock Hands */}
          <line x1="330" y1="110" x2="330" y2="95" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" />
          <line x1="330" y1="110" x2="342" y2="110" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="330" cy="110" r="3" fill="#0f172a" />
          {/* Top button */}
          <rect x="326" y="77" width="8" height="6" rx="2" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
          {/* 48h pill */}
          <rect x="308" y="145" width="44" height="16" rx="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="314" y="156" fontSize="8" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">48h SLA</text>
        </g>

        {/* ══ NDA & 100% IP SHIELD (bottom-left) ══ */}
        <g className="kfl3" style={{ transformOrigin: '65px 200px' }}>
          <path d="M65,180 L82,187 L82,208 Q82,220 65,226 Q48,220 48,208 L48,187 Z"
            fill="#10b981" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polyline points="58,202 63,207 72,196" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* NDA label */}
          <rect x="42" y="232" width="46" height="14" rx="3" fill="#ffffff" stroke="#e8edf4" strokeWidth="1.5" />
          <text x="47" y="243" fontSize="8" fontWeight="800" fill="#065f46" fontFamily="sans-serif">100% IP</text>
        </g>

        {/* ══ LAUNCH ROCKET (top-center) ══ */}
        <g className="kfl3" style={{ transformOrigin: '220px 80px' }}>
          <ellipse cx="220" cy="85" rx="8" ry="16" fill="#4f46e5" stroke="#0f172a" strokeWidth="2" />
          <polygon points="220,65 214,80 226,80" fill="#818cf8" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="220" cy="83" r="3" fill="#93c5fd" />
          <polygon points="216,101 224,101 220,112" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
        </g>

        {/* ══ CONNECTOR DASH LINES ══ */}
        <line x1="130" y1="120" x2="165" y2="170" stroke="#c4b5fd" strokeWidth="1.5" className="kdash" />
        <line x1="305" y1="125" x2="275" y2="170" stroke="#818cf8" strokeWidth="1.5" className="kdash" />
        <line x1="82" y1="205" x2="135" y2="205" stroke="#a7f3d0" strokeWidth="1.5" className="kdash" />

        {/* ══ STATUS DOTS ══ */}
        <circle cx="45" cy="65" r="4" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" className="kpulse" />
        <circle cx="400" cy="65" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="kpulse" />
        <circle cx="400" cy="240" r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" className="kpulse" />
      </svg>
    </Box>
  );
}
