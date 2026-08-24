'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * GrowthIllustration
 * Isometric SVG — bar chart, line graph, upward trend arrow, funnel, analytics nodes
 * Colors: indigo + emerald (growth) + amber (conversion)
 */
export default function GrowthIllustration({ height = 340 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 220, sm: 280, md: height } }}>
      <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes gfl1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
            @keyframes gfl2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes gfl3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
            @keyframes gpulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
            @keyframes grise { from{transform:scaleY(0)} to{transform:scaleY(1)} }
            .gfl1{animation:gfl1 4.2s ease-in-out infinite;}
            .gfl2{animation:gfl2 5s ease-in-out infinite 0.7s;}
            .gfl3{animation:gfl3 3.5s ease-in-out infinite 0.2s;}
            .gpulse{animation:gpulse 2.2s ease-in-out infinite;}
          `}</style>
        </defs>

        {/* Dot grid */}
        <pattern id="gdots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(16,185,129,0.1)" />
        </pattern>
        <rect width="480" height="360" fill="url(#gdots)" />

        {/* ══ ISOMETRIC BAR CHART (center-left) ══ */}
        {[
          { x: 145, barH: 40, topFill: '#10b981', leftFill: '#065f46', rightFill: '#047857' },
          { x: 175, barH: 70, topFill: '#34d399', leftFill: '#047857', rightFill: '#059669' },
          { x: 205, barH: 100, topFill: '#10b981', leftFill: '#065f46', rightFill: '#047857' },
          { x: 235, barH: 140, topFill: '#4f46e5', leftFill: '#312e81', rightFill: '#3730a3' },
          { x: 265, barH: 160, topFill: '#6366f1', leftFill: '#3730a3', rightFill: '#4338ca' },
        ].map((bar, i) => {
          const baseY = 290;
          const topY = baseY - bar.barH;
          return (
            <g key={i}>
              {/* Top face (isometric) */}
              <polygon
                points={`${bar.x},${topY - 12} ${bar.x + 20},${topY} ${bar.x},${topY + 12} ${bar.x - 20},${topY}`}
                fill={bar.topFill} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round"
              />
              {/* Left face */}
              <polygon
                points={`${bar.x - 20},${topY} ${bar.x},${topY + 12} ${bar.x},${baseY + 12} ${bar.x - 20},${baseY}`}
                fill={bar.leftFill} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round"
              />
              {/* Right face */}
              <polygon
                points={`${bar.x + 20},${topY} ${bar.x},${topY + 12} ${bar.x},${baseY + 12} ${bar.x + 20},${baseY}`}
                fill={bar.rightFill} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round"
              />
            </g>
          );
        })}

        {/* ══ ISOMETRIC LINE GRAPH / TREND (top-right) ══ */}
        <g className="gfl1" style={{ transformOrigin: '370px 170px' }}>
          {/* Base platform */}
          <polygon points="310,215 430,215 430,230 310,230" fill="#e8edf4" stroke="#0f172a" strokeWidth="2" />
          <polygon points="310,215 310,230 295,222 295,207" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
          {/* Trend line */}
          <polyline
            points="320,210 345,196 370,182 395,165 420,145"
            stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            fill="none"
          />
          {/* Line dots */}
          {[[320,210],[345,196],[370,182],[395,165],[420,145]].map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
          ))}
          {/* Shaded area under line */}
          <polygon
            points="320,210 345,196 370,182 395,165 420,145 420,215 320,215"
            fill="rgba(79,70,229,0.12)"
          />
          {/* Upward arrow at end */}
          <polygon points="420,145 415,158 425,158" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
        </g>

        {/* ══ FUNNEL (bottom-right) ══ */}
        <g className="gfl2" style={{ transformOrigin: '400px 270px' }}>
          {/* Top layer — wide */}
          <polygon points="360,240 440,240 430,260 370,260" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="360,240 370,260 370,264 360,244" fill="#312e81" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          {/* Middle */}
          <polygon points="370,260 430,260 420,278 380,278" fill="#6366f1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="370,260 380,278 380,282 370,264" fill="#3730a3" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          {/* Bottom — narrow */}
          <polygon points="380,278 420,278 415,295 385,295" fill="#818cf8" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Conversion dot */}
          <circle cx="400" cy="308" r="8" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
          <circle cx="400" cy="308" r="4" fill="#fbbf24" />
          {/* Drop stem */}
          <line x1="400" y1="295" x2="400" y2="300" stroke="#0f172a" strokeWidth="2" />
          {/* Labels */}
          <text x="385" y="252" fontSize="8" fill="#ffffff" fontWeight="800" fontFamily="sans-serif">VISIT</text>
          <text x="385" y="272" fontSize="8" fill="#ffffff" fontWeight="800" fontFamily="sans-serif">LEAD</text>
          <text x="386" y="290" fontSize="8" fill="#0f172a" fontWeight="800" fontFamily="sans-serif">WIN</text>
        </g>

        {/* ══ TARGET / ACCURACY CIRCLE (top-left) ══ */}
        <g className="gfl3" style={{ transformOrigin: '90px 130px' }}>
          <circle cx="90" cy="130" r="36" fill="none" stroke="#10b981" strokeWidth="2.5" />
          <circle cx="90" cy="130" r="24" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="5,3" />
          <circle cx="90" cy="130" r="12" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
          <circle cx="90" cy="130" r="5" fill="#ffffff" />
          {/* Crosshair */}
          <line x1="90" y1="90" x2="90" y2="170" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="50" y1="130" x2="130" y2="130" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
        </g>

        {/* ══ FLOATING METRIC CARDS ══ */}
        <g className="gfl1" style={{ transformOrigin: '80px 260px' }}>
          <rect x="50" y="245" width="72" height="42" rx="6" fill="#ffffff" stroke="#e8edf4" strokeWidth="2" />
          <text x="58" y="264" fontSize="14" fontWeight="900" fill="#10b981" fontFamily="sans-serif">+180%</text>
          <text x="58" y="278" fontSize="8" fill="#64748b" fontFamily="sans-serif">MRR Growth</text>
        </g>

        <g className="gfl2" style={{ transformOrigin: '150px 100px' }}>
          <rect x="118" y="85" width="64" height="38" rx="6" fill="#ffffff" stroke="#e8edf4" strokeWidth="2" />
          <text x="126" y="103" fontSize="12" fontWeight="900" fill="#4f46e5" fontFamily="sans-serif">100/100</text>
          <text x="126" y="116" fontSize="8" fill="#64748b" fontFamily="sans-serif">Lighthouse</text>
        </g>

        {/* ══ TRENDING ARROW (large accent) ══ */}
        <g className="gfl3" style={{ transformOrigin: '210px 95px' }}>
          <polygon points="185,115 235,75 235,90 255,90 255,75 255,60 240,60 240,80 190,120"
            fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        </g>

        {/* ══ CONNECTOR LINES ══ */}
        <line x1="126" y1="130" x2="140" y2="175" stroke="#d1fae5" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="240" y1="145" x2="295" y2="200" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="122" y1="265" x2="140" y2="260" stroke="#d1fae5" strokeWidth="1" strokeDasharray="4,3" />
        <line x1="360" y1="250" x2="295" y2="240" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5,4" />

        {/* ══ STATUS DOTS ══ */}
        <circle cx="450" cy="80" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="gpulse" />
        <circle cx="50" cy="350" r="4" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" className="gpulse" />
        <circle cx="450" cy="340" r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" className="gpulse" />
      </svg>
    </Box>
  );
}
