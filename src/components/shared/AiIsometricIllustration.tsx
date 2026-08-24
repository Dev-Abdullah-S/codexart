'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/** AI Automation isometric SVG — neural agents, data flow, pipeline nodes */
export default function AiIsometricIllustration({ height = 340 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 220, sm: 280, md: height } }}>
      <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes fl1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
            @keyframes fl2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes dash { to{stroke-dashoffset:-20} }
            @keyframes pulse2 { 0%,100%{opacity:0.4} 50%{opacity:1} }
            .afl1{animation:fl1 3.8s ease-in-out infinite;}
            .afl2{animation:fl2 4.5s ease-in-out infinite 0.6s;}
            .apulse{animation:pulse2 2s ease-in-out infinite;}
            .adash{stroke-dasharray:8,5;animation:dash 1.2s linear infinite;}
          `}</style>
        </defs>

        {/* Subtle background */}
        <pattern id="adots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(79,70,229,0.1)" />
        </pattern>
        <rect width="480" height="360" fill="url(#adots)" />

        {/* ── Central Brain/Hub cube ── */}
        <g className="afl1" style={{ transformOrigin: '240px 170px' }}>
          <polygon points="240,120 310,158 240,196 170,158" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="170,158 240,196 240,236 170,196" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="310,158 240,196 240,236 310,196" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Brain symbol on top */}
          <ellipse cx="240" cy="158" rx="22" ry="13" fill="rgba(129,140,248,0.3)" />
          <path d="M228,152 Q240,145 252,152 Q258,158 252,165 Q240,170 228,165 Q222,158 228,152Z" fill="none" stroke="#a5b4fc" strokeWidth="1.5" />
          <line x1="240" y1="152" x2="240" y2="165" stroke="#a5b4fc" strokeWidth="1" />
          <line x1="230" y1="158" x2="250" y2="158" stroke="#a5b4fc" strokeWidth="1" />
        </g>

        {/* ── Agent Node 1 (top-left) ── */}
        <g className="afl2" style={{ transformOrigin: '110px 130px' }}>
          <polygon points="110,105 150,127 110,150 70,127" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="70,127 110,150 110,175 70,152" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="150,127 110,150 110,175 150,152" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="110" cy="127" r="8" fill="#a78bfa" stroke="#0f172a" strokeWidth="1.5" />
          <line x1="106" y1="124" x2="114" y2="130" stroke="#0f172a" strokeWidth="1.5" />
          <line x1="114" y1="124" x2="106" y2="130" stroke="#0f172a" strokeWidth="1.5" />
        </g>

        {/* ── Agent Node 2 (top-right) ── */}
        <g className="afl1" style={{ transformOrigin: '370px 130px' }}>
          <polygon points="370,105 410,127 370,150 330,127" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="330,127 370,150 370,175 330,152" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="410,127 370,150 370,175 410,152" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="370" cy="127" r="8" fill="#a78bfa" stroke="#0f172a" strokeWidth="1.5" />
          <text x="367" y="131" fontSize="9" fill="#0f172a" fontWeight="bold" fontFamily="monospace">AI</text>
        </g>

        {/* ── Agent Node 3 (bottom-left) ── */}
        <g className="afl2" style={{ transformOrigin: '110px 255px' }}>
          <polygon points="110,230 150,252 110,275 70,252" fill="#10b981" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="70,252 110,275 110,300 70,278" fill="#065f46" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="150,252 110,275 110,300 150,278" fill="#047857" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="110" cy="252" r="7" fill="#34d399" stroke="#0f172a" strokeWidth="1.5" className="apulse" />
        </g>

        {/* ── Agent Node 4 (bottom-right) ── */}
        <g className="afl1" style={{ transformOrigin: '370px 255px' }}>
          <polygon points="370,230 410,252 370,275 330,252" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="330,252 370,275 370,300 330,278" fill="#b45309" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="410,252 370,275 370,300 410,278" fill="#d97706" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="370,242 379,252 370,262 361,252" fill="#fde68a" stroke="#0f172a" strokeWidth="1.5" />
        </g>

        {/* ── Animated Data Flow Lines ── */}
        {/* Hub to Agent 1 */}
        <line x1="175" y1="160" x2="148" y2="144" stroke="#818cf8" strokeWidth="2" className="adash" />
        {/* Hub to Agent 2 */}
        <line x1="305" y1="160" x2="332" y2="144" stroke="#818cf8" strokeWidth="2" className="adash" />
        {/* Hub to Agent 3 */}
        <line x1="185" y1="200" x2="148" y2="248" stroke="#34d399" strokeWidth="2" className="adash" />
        {/* Hub to Agent 4 */}
        <line x1="295" y1="200" x2="332" y2="248" stroke="#fbbf24" strokeWidth="2" className="adash" />

        {/* ── Floating Document Packets ── */}
        <g style={{ transform: 'translate(205px, 130px) rotate(-20deg)' }} className="afl2">
          <rect x="0" y="0" width="18" height="22" rx="3" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
          <line x1="4" y1="7" x2="14" y2="7" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="4" y1="12" x2="14" y2="12" stroke="#c7d2fe" strokeWidth="1" />
          <line x1="4" y1="17" x2="10" y2="17" stroke="#c7d2fe" strokeWidth="1" />
        </g>
        <g style={{ transform: 'translate(258px, 222px) rotate(15deg)' }} className="afl1">
          <rect x="0" y="0" width="16" height="20" rx="3" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
          <line x1="4" y1="6" x2="12" y2="6" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="4" y1="11" x2="12" y2="11" stroke="#c7d2fe" strokeWidth="1" />
        </g>

        {/* ── Gear / Cog (top center) ── */}
        <g style={{ transformOrigin: '240px 72px', animation: 'spin 8s linear infinite' }}>
          <circle cx="240" cy="72" r="14" fill="none" stroke="#c7d2fe" strokeWidth="2" />
          <circle cx="240" cy="72" r="6" fill="#4f46e5" stroke="#0f172a" strokeWidth="2" />
          {[0,45,90,135,180,225,270,315].map((deg, i) => {
            const rad = deg * Math.PI / 180;
            const x1 = 240 + 12 * Math.cos(rad);
            const y1 = 72 + 12 * Math.sin(rad);
            const x2 = 240 + 17 * Math.cos(rad);
            const y2 = 72 + 17 * Math.sin(rad);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />;
          })}
        </g>

        {/* ── Cloud element ── */}
        <g className="afl2" style={{ transformOrigin: '430px 200px' }}>
          <ellipse cx="430" cy="205" rx="20" ry="12" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="420" cy="209" rx="13" ry="9" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="442" cy="208" rx="12" ry="9" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        </g>

        {/* ── Status dots ── */}
        <circle cx="60" cy="80" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="apulse" />
        <circle cx="420" cy="80" r="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" className="apulse" />
        <circle cx="60" cy="300" r="4" fill="#818cf8" stroke="#0f172a" strokeWidth="1.5" className="apulse" />
        <circle cx="420" cy="300" r="4" fill="#818cf8" stroke="#0f172a" strokeWidth="1.5" className="apulse" />
      </svg>
    </Box>
  );
}
