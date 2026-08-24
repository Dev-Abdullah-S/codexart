'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * BentoAiAgentsIllustration
 * Unique SVG for Bento Card 4 (AI Automation & Agentic Workflows)
 */
export default function BentoAiAgentsIllustration({ height = 280 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes ba1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
            @keyframes ba2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
            @keyframes badash { to{stroke-dashoffset:-14} }
            .ba1{animation:ba1 4s ease-in-out infinite;}
            .ba2{animation:ba2 4.8s ease-in-out infinite 0.4s;}
            .badash{stroke-dasharray:5,3;animation:badash 1s linear infinite;}
          `}</style>
        </defs>

        {/* ══ MULTI-AGENT SWARM CONSENSUS ══ */}
        {/* Agent 1 (Top Left) */}
        <g className="ba1" style={{ transformOrigin: '120px 90px' }}>
          <polygon points="120,65 155,83 120,102 85,83" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="85,83 120,102 120,122 85,103" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="155,83 120,102 120,122 155,103" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="100" y="87" fontSize="7" fontWeight="900" fill="#ffffff" fontFamily="monospace">AGENT-1</text>
        </g>

        {/* Agent 2 (Top Right) */}
        <g className="ba2" style={{ transformOrigin: '320px 90px' }}>
          <polygon points="320,65 355,83 320,102 285,83" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="285,83 320,102 320,122 285,103" fill="#0369a1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="355,83 320,102 320,122 355,103" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="300" y="87" fontSize="7" fontWeight="900" fill="#ffffff" fontFamily="monospace">AGENT-2</text>
        </g>

        {/* Central Master Decision Orchestrator */}
        <g className="ba1" style={{ transformOrigin: '220px 170px' }}>
          <polygon points="220,135 270,160 220,185 170,160" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="170,160 220,185 220,210 170,185" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="270,160 220,185 220,210 270,185" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="220" cy="160" r="8" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <polyline points="217,160 219,162 223,158" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Animated Synapse Flows */}
        <line x1="155" y1="95" x2="190" y2="145" stroke="#818cf8" strokeWidth="2" className="badash" />
        <line x1="285" y1="95" x2="250" y2="145" stroke="#38bdf8" strokeWidth="2" className="badash" />
      </svg>
    </Box>
  );
}
