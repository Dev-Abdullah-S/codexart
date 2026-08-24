'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * BentoDesignIllustration
 * Unique SVG for Bento Grid Card 1 (UI/UX & Design Systems)
 */
export default function BentoDesignIllustration({ height = 280 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes bd1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
            @keyframes bd2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
            .bd1{animation:bd1 4s ease-in-out infinite;}
            .bd2{animation:bd2 4.5s ease-in-out infinite 0.6s;}
          `}</style>
        </defs>

        {/* ══ CENTRAL UI COMPONENT STACK ══ */}
        <g className="bd1" style={{ transformOrigin: '220px 140px' }}>
          {/* Card layer 2 */}
          <polygon points="220,130 300,160 220,190 140,160" fill="#c4b5fd" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="140,160 220,190 220,205 140,175" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="300,160 220,190 220,205 300,175" fill="#6d28d9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Top card layer */}
          <polygon points="220,85 310,120 220,155 130,120" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="130,120 220,155 220,172 130,137" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="310,120 220,155 220,172 310,137" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Top card UI elements */}
          <rect x="175" y="108" width="50" height="8" rx="4" fill="#ffffff" />
          <rect x="175" y="120" width="35" height="6" rx="3" fill="#a5b4fc" />
          <circle cx="255" cy="115" r="8" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
        </g>

        {/* ══ COLOR TOKENS (Left) ══ */}
        <g className="bd2" style={{ transformOrigin: '80px 130px' }}>
          {[
            { y: 135, fill: '#f59e0b', stroke: '#b45309' },
            { y: 115, fill: '#10b981', stroke: '#065f46' },
            { y: 95, fill: '#ec4899', stroke: '#9d174d' },
          ].map((t, i) => (
            <g key={i}>
              <polygon points={`80,${t.y - 10} 100,${t.y} 80,${t.y + 10} 60,${t.y}`} fill={t.fill} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
              <polygon points={`60,${t.y} 80,${t.y + 10} 80,${t.y + 16} 60,${t.y + 6}`} fill={t.stroke} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
              <polygon points={`100,${t.y} 80,${t.y + 10} 80,${t.y + 16} 100,${t.y + 6}`} fill={t.stroke} stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
            </g>
          ))}
        </g>

        {/* ══ FIGMA VECTOR TOOL (Right) ══ */}
        <g className="bd1" style={{ transformOrigin: '350px 120px' }}>
          <rect x="320" y="85" width="60" height="60" rx="4" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="4,3" />
          <circle cx="320" cy="85" r="4" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="380" cy="85" r="4" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="320" cy="145" r="4" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="380" cy="145" r="4" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
          <polygon points="350,105 345,125 355,120" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
        </g>
      </svg>
    </Box>
  );
}
