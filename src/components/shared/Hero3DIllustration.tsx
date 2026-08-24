'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * Hero3DIllustration
 * Inline animated SVG isometric illustration in MongoDB-style bold flat art.
 * Uses CodexArt brand colors: indigo (#4f46e5), violet (#7c3aed), emerald (#10b981).
 * No external image dependencies — renders instantly, perfectly sharp at all sizes.
 */
export default function Hero3DIllustration({ height = 400 }: { height?: number }) {
  return (
    <Box
      sx={{
        width: '100%',
        height: { xs: 260, sm: 340, md: height },
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        viewBox="0 0 480 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
        aria-hidden="true"
      >
        {/* ── Definitions ── */}
        <defs>
          <style>{`
            @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
            @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes float3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-11px)} }
            @keyframes pulse  { 0%,100%{opacity:0.5} 50%{opacity:1} }
            @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
            .fl1 { animation: float1 4s ease-in-out infinite; }
            .fl2 { animation: float2 5s ease-in-out infinite 0.8s; }
            .fl3 { animation: float3 3.5s ease-in-out infinite 0.4s; }
            .pulse { animation: pulse 2.5s ease-in-out infinite; }
          `}</style>
        </defs>

        {/* ── Background subtle dot grid ── */}
        <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(79,70,229,0.12)" />
        </pattern>
        <rect width="480" height="380" fill="url(#dots)" />

        {/* ═══════════════════════════════════════
            MAIN ISOMETRIC MONITOR BLOCK
        ═══════════════════════════════════════ */}
        <g className="fl1" style={{ transformOrigin: '240px 190px' }}>
          {/* Monitor base – top face */}
          <polygon points="240,100 340,155 240,210 140,155" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Monitor left face */}
          <polygon points="140,155 240,210 240,260 140,205" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Monitor right face */}
          <polygon points="340,155 240,210 240,260 340,205" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Screen bezel on top face */}
          <polygon points="240,108 330,158 240,202 150,158" fill="#1e1b4b" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />

          {/* Code lines on screen */}
          <line x1="175" y1="152" x2="220" y2="128" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="175" y1="162" x2="240" y2="124" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="190" y1="172" x2="250" y2="144" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="200" y1="180" x2="270" y2="153" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="210" y1="188" x2="285" y2="162" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />

          {/* Glow accent on screen */}
          <ellipse cx="240" cy="158" rx="35" ry="20" fill="rgba(129,140,248,0.15)" />
        </g>

        {/* ═══════════════════════════════════════
            FLOATING UI CARD (top right)
        ═══════════════════════════════════════ */}
        <g className="fl2" style={{ transformOrigin: '370px 120px' }}>
          {/* Card top */}
          <polygon points="370,95 420,122 370,150 320,122" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Card left */}
          <polygon points="320,122 370,150 370,175 320,148" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Card right */}
          <polygon points="420,122 370,150 370,175 420,148" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Card inner lines */}
          <line x1="332" y1="118" x2="355" y2="106" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="332" y1="126" x2="368" y2="107" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeLinecap="round" />
          <circle cx="370" cy="112" r="6" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
        </g>

        {/* ═══════════════════════════════════════
            FLOATING DESIGN TOKEN HEXAGON (top left)
        ═══════════════════════════════════════ */}
        <g className="fl3" style={{ transformOrigin: '120px 115px' }}>
          <polygon
            points="120,95 138,105 138,125 120,135 102,125 102,105"
            fill="#f59e0b"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Hex shadow/depth */}
          <polygon
            points="102,105 120,95 120,135 102,125"
            fill="#b45309"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner hex */}
          <polygon
            points="120,103 132,109 132,123 120,129 108,123 108,109"
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1"
          />
        </g>

        {/* ═══════════════════════════════════════
            SMALL DATA CUBE (bottom left)
        ═══════════════════════════════════════ */}
        <g className="fl2" style={{ transformOrigin: '110px 240px' }}>
          <polygon points="110,215 145,233 110,252 75,233" fill="#10b981" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="75,233 110,252 110,280 75,262" fill="#065f46" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="145,233 110,252 110,280 145,262" fill="#047857" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        </g>

        {/* ═══════════════════════════════════════
            STACKED SERVER BLOCKS (bottom right)
        ═══════════════════════════════════════ */}
        {/* Block 3 (bottom) */}
        <polygon points="360,270 400,292 360,314 320,292" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="320,292 360,314 360,332 320,310" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="400,292 360,314 360,332 400,310" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Block 2 (middle) */}
        <polygon points="360,248 400,270 360,292 320,270" fill="#6366f1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="320,270 360,292 360,314 320,292" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="400,270 360,292 360,314 400,292" fill="#4338ca" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Block 1 (top) */}
        <polygon points="360,226 400,248 360,270 320,248" fill="#818cf8" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="320,248 360,270 360,292 320,270" fill="#4338ca" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="400,248 360,270 360,292 400,270" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Status LED on top block */}
        <circle cx="370" cy="243" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="pulse" />
        <circle cx="382" cy="237" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="pulse" />

        {/* ═══════════════════════════════════════
            ROBOT / AI AGENT (center-left)
        ═══════════════════════════════════════ */}
        <g className="fl1" style={{ transformOrigin: '175px 260px' }}>
          {/* Head */}
          <rect x="162" y="238" width="26" height="22" rx="4" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" />
          {/* Antenna */}
          <line x1="175" y1="238" x2="175" y2="225" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="175" cy="222" r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="170" cy="247" r="3" fill="#a5b4fc" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="180" cy="247" r="3" fill="#a5b4fc" stroke="#0f172a" strokeWidth="1.5" />
          {/* Eye glint */}
          <circle cx="171" cy="246" r="1" fill="#ffffff" />
          <circle cx="181" cy="246" r="1" fill="#ffffff" />
          {/* Mouth */}
          <rect x="169" y="254" width="12" height="3" rx="1.5" fill="#4f46e5" stroke="#0f172a" strokeWidth="1" />
          {/* Body */}
          <rect x="159" y="262" width="32" height="28" rx="3" fill="#6366f1" stroke="#0f172a" strokeWidth="2.5" />
          {/* Body screen */}
          <rect x="165" y="267" width="20" height="14" rx="2" fill="#1e1b4b" />
          <line x1="168" y1="271" x2="182" y2="271" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="168" y1="275" x2="178" y2="275" stroke="#818cf8" strokeWidth="1" />
          <line x1="168" y1="279" x2="180" y2="279" stroke="#818cf8" strokeWidth="1" />
        </g>

        {/* ═══════════════════════════════════════
            PAINTBRUSH + CODE BRACKETS (top-center)
        ═══════════════════════════════════════ */}
        <g style={{ transform: 'rotate(-30deg)', transformOrigin: '245px 72px' }}>
          {/* Brush handle */}
          <rect x="238" y="42" width="8" height="36" rx="3" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
          {/* Brush head */}
          <ellipse cx="242" cy="42" rx="7" ry="10" fill="#4f46e5" stroke="#0f172a" strokeWidth="2" />
          {/* Brush tip */}
          <polygon points="242,33 246,40 238,40" fill="#818cf8" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        {/* Code curly brackets */}
        <text x="255" y="75" fontSize="18" fontWeight="900" fill="#4f46e5" stroke="#0f172a" strokeWidth="0.5" fontFamily="monospace">{'{ }'}</text>

        {/* ═══════════════════════════════════════
            DOTTED CONNECTOR LINES
        ═══════════════════════════════════════ */}
        <line x1="175" y1="238" x2="210" y2="200" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />
        <line x1="188" y1="260" x2="230" y2="245" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />
        <line x1="320" y1="248" x2="280" y2="230" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />
        <line x1="370" y1="150" x2="330" y2="160" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />
        <line x1="120" y1="135" x2="165" y2="165" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />
        <line x1="110" y1="215" x2="155" y2="200" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />

        {/* ═══════════════════════════════════════
            CLOUD ELEMENT (right-mid)
        ═══════════════════════════════════════ */}
        <g className="fl3" style={{ transformOrigin: '415px 205px' }}>
          <ellipse cx="415" cy="210" rx="22" ry="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="403" cy="214" rx="14" ry="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="428" cy="213" rx="14" ry="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          {/* Shadow */}
          <ellipse cx="415" cy="220" rx="18" ry="5" fill="rgba(15,23,42,0.08)" />
        </g>

        {/* ═══════════════════════════════════════
            FLOATING DIAMOND ACCENT
        ═══════════════════════════════════════ */}
        <g className="fl2" style={{ transformOrigin: '68px 168px' }}>
          <polygon points="68,155 80,168 68,181 56,168" fill="#ec4899" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="56,168 68,155 68,181" fill="#be185d" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* ═══════════════════════════════════════
            SMALL FLOATING DOTS (depth cues)
        ═══════════════════════════════════════ */}
        <circle cx="310" cy="95" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="pulse" />
        <circle cx="155" cy="305" r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" className="pulse" />
        <circle cx="420" cy="165" r="3" fill="#6366f1" stroke="#0f172a" strokeWidth="1" className="pulse" />
      </svg>
    </Box>
  );
}
