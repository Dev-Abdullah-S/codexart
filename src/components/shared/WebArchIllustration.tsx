'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * WebArchIllustration
 * Isometric SVG — server rack, globe network, rocket launch, CDN edge nodes
 * Colors: indigo + sky blue + emerald
 */
export default function WebArchIllustration({ height = 340 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 220, sm: 280, md: height } }}>
      <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes wfl1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
            @keyframes wfl2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes wfl3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
            @keyframes wpulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
            @keyframes wlaunch { 0%{transform:translateY(0)} 100%{transform:translateY(-20px); opacity:0} }
            @keyframes wdash { to{stroke-dashoffset:-16} }
            .wfl1{animation:wfl1 4s ease-in-out infinite;}
            .wfl2{animation:wfl2 5s ease-in-out infinite 0.8s;}
            .wfl3{animation:wfl3 3.6s ease-in-out infinite 0.3s;}
            .wpulse{animation:wpulse 2s ease-in-out infinite;}
            .wdash{stroke-dasharray:6,4;animation:wdash 1s linear infinite;}
          `}</style>
        </defs>

        {/* Dot grid */}
        <pattern id="wdots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(14,165,233,0.12)" />
        </pattern>
        <rect width="480" height="360" fill="url(#wdots)" />

        {/* ══ SERVER RACK — 4 stacked blocks ══ */}
        {[
          { yTop: 260, topFill: '#0ea5e9', leftFill: '#0369a1', rightFill: '#0284c7' },
          { yTop: 236, topFill: '#38bdf8', leftFill: '#0284c7', rightFill: '#0369a1' },
          { yTop: 212, topFill: '#0ea5e9', leftFill: '#0369a1', rightFill: '#0284c7' },
          { yTop: 188, topFill: '#7dd3fc', leftFill: '#0284c7', rightFill: '#0369a1' },
        ].map((b, i) => (
          <g key={i}>
            <polygon
              points={`180,${b.yTop} 240,${b.yTop + 24} 180,${b.yTop + 48} 120,${b.yTop + 24}`}
              fill={b.topFill} stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round"
            />
            <polygon
              points={`120,${b.yTop + 24} 180,${b.yTop + 48} 180,${b.yTop + 64} 120,${b.yTop + 40}`}
              fill={b.leftFill} stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round"
            />
            <polygon
              points={`240,${b.yTop + 24} 180,${b.yTop + 48} 180,${b.yTop + 64} 240,${b.yTop + 40}`}
              fill={b.rightFill} stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round"
            />
            {/* LED indicators */}
            <circle cx="130" cy={b.yTop + 30} r="3" fill="#10b981" stroke="#0f172a" strokeWidth="1" className="wpulse" />
            <circle cx="139" cy={b.yTop + 25} r="3" fill="#10b981" stroke="#0f172a" strokeWidth="1" className="wpulse" />
          </g>
        ))}

        {/* ══ GLOBE / NETWORK (right side) ══ */}
        <g className="wfl1" style={{ transformOrigin: '350px 190px' }}>
          {/* Globe circle */}
          <circle cx="350" cy="190" r="52" fill="none" stroke="#0ea5e9" strokeWidth="2.5" />
          <circle cx="350" cy="190" r="52" fill="rgba(14,165,233,0.06)" />
          {/* Latitude lines */}
          <ellipse cx="350" cy="190" rx="52" ry="18" fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4,3" />
          <ellipse cx="350" cy="173" rx="40" ry="12" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4,3" />
          <ellipse cx="350" cy="207" rx="40" ry="12" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4,3" />
          {/* Longitude line */}
          <line x1="350" y1="138" x2="350" y2="242" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="298" y1="190" x2="402" y2="190" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4,3" />
          {/* Continent blobs */}
          <ellipse cx="333" cy="178" rx="12" ry="8" fill="#0ea5e9" opacity="0.7" />
          <ellipse cx="362" cy="194" rx="10" ry="7" fill="#38bdf8" opacity="0.7" />
          <ellipse cx="345" cy="200" rx="7" ry="5" fill="#0ea5e9" opacity="0.5" />
        </g>

        {/* ══ EDGE NODE CONNECTIONS ══ */}
        {[
          { x: 350, y: 138, tx: 280, ty: 110 },
          { x: 402, y: 190, tx: 440, ty: 175 },
          { x: 350, y: 242, tx: 380, ty: 275 },
          { x: 298, y: 190, tx: 255, ty: 195 },
        ].map((n, i) => (
          <g key={i}>
            <line x1={n.x} y1={n.y} x2={n.tx} y2={n.ty} stroke="#38bdf8" strokeWidth="1.5" className="wdash" />
            <circle cx={n.tx} cy={n.ty} r="6" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2" />
            <circle cx={n.tx} cy={n.ty} r="10" fill="none" stroke="#38bdf8" strokeWidth="1" className="wpulse" />
          </g>
        ))}

        {/* ══ ROCKET LAUNCH ══ */}
        <g className="wfl3" style={{ transformOrigin: '180px 160px' }}>
          {/* Rocket body */}
          <ellipse cx="180" cy="165" rx="10" ry="20" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" />
          {/* Nose */}
          <polygon points="180,142 172,160 188,160" fill="#818cf8" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          {/* Fins */}
          <polygon points="172,175 165,188 172,185" fill="#312e81" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="188,175 195,188 188,185" fill="#312e81" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Window */}
          <circle cx="180" cy="163" r="5" fill="#93c5fd" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="180" cy="163" r="2" fill="#ffffff" />
          {/* Flame */}
          <polygon points="175,185 185,185 180,200" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="177,188 183,188 180,198" fill="#fcd34d" />
        </g>

        {/* ══ SHIELD (security) ══ */}
        <g className="wfl2" style={{ transformOrigin: '80px 200px' }}>
          <path d="M80,175 L100,182 L100,205 Q100,218 80,225 Q60,218 60,205 L60,182 Z"
            fill="#10b981" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M80,182 L94,187 L94,206 Q94,216 80,222 Q66,216 66,206 L66,187 Z"
            fill="#065f46" stroke="#0f172a" strokeWidth="1.5" />
          <polyline points="73,200 78,206 89,194" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* ══ SPEED LINES (from rocket) ══ */}
        <line x1="165" y1="185" x2="142" y2="195" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4,3" className="wdash" />
        <line x1="163" y1="175" x2="136" y2="178" stroke="#818cf8" strokeWidth="1" strokeDasharray="3,3" className="wdash" />

        {/* ══ CLOUD ELEMENT ══ */}
        <g className="wfl2" style={{ transformOrigin: '75px 110px' }}>
          <ellipse cx="75" cy="113" rx="24" ry="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="62" cy="118" rx="15" ry="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="90" cy="117" rx="14" ry="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="75" cy="124" rx="20" ry="5" fill="rgba(15,23,42,0.07)" />
        </g>

        {/* ══ PERFORMANCE CHIP ══ */}
        <g className="wfl3" style={{ transformOrigin: '420px 290px' }}>
          <rect x="400" y="275" width="44" height="34" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          {/* Pins */}
          {[0,8,16,24,32].map((x) => (
            <React.Fragment key={x}>
              <line x1={404 + x} y1="275" x2={404 + x} y2="269" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
              <line x1={404 + x} y1="309" x2={404 + x} y2="315" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            </React.Fragment>
          ))}
          {[0,10,20].map((y) => (
            <React.Fragment key={y}>
              <line x1="400" y1={280 + y} x2="394" y2={280 + y} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
              <line x1="444" y1={280 + y} x2="450" y2={280 + y} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            </React.Fragment>
          ))}
          <rect x="408" y="283" width="28" height="18" rx="2" fill="#0ea5e9" />
          <text x="414" y="295" fontSize="8" fontWeight="900" fill="#ffffff" fontFamily="monospace">CPU</text>
        </g>

        {/* ══ STATUS DOTS ══ */}
        <circle cx="450" cy="100" r="5" fill="#0ea5e9" stroke="#0f172a" strokeWidth="1.5" className="wpulse" />
        <circle cx="55" cy="290" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="wpulse" />
        <circle cx="435" cy="75" r="4" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" className="wpulse" />
      </svg>
    </Box>
  );
}
