'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * AiSolutionsHeroIllustration
 * Unique SVG banner for the AI Solutions page
 * Features: Multi-agent consensus swarm, air-gapped private VPC LLM, hybrid RAG retriever, live telemetry pulse
 */
export default function AiSolutionsHeroIllustration({ height = 320 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 240, sm: 280, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 540 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes ash1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
            @keyframes ash2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes ashpulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
            @keyframes ashdash { to{stroke-dashoffset:-20} }
            .ash1{animation:ash1 4s ease-in-out infinite;}
            .ash2{animation:ash2 4.6s ease-in-out infinite 0.5s;}
            .ashpulse{animation:ashpulse 2s ease-in-out infinite;}
            .ashdash{stroke-dasharray:6,4;animation:ashdash 1.2s linear infinite;}
          `}</style>
        </defs>

        <pattern id="ashdots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(79,70,229,0.12)" />
        </pattern>
        <rect width="540" height="320" fill="url(#ashdots)" />

        {/* ══ CENTRAL PRIVATE VPC LLM CLUSTER ══ */}
        <g className="ash1" style={{ transformOrigin: '270px 160px' }}>
          <polygon points="270,95 360,140 270,185 180,140" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="180,140 270,185 270,230 180,185" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="360,140 270,185 270,230 360,185" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />

          {/* VPC Badge */}
          <rect x="225" y="145" width="90" height="20" rx="4" fill="#1e1b4b" />
          <text x="235" y="158" fontSize="9" fontWeight="900" fill="#34d399" fontFamily="monospace">PRIVATE VPC LLM</text>
        </g>

        {/* ══ AGENT SWARM 1 (Left) ══ */}
        <g className="ash2" style={{ transformOrigin: '110px 140px' }}>
          <polygon points="110,110 155,133 110,155 65,133" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="65,133 110,155 110,180 65,158" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="155,133 110,155 110,180 155,158" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="82" y="137" fontSize="8" fontWeight="800" fill="#ffffff" fontFamily="monospace">LANGGRAPH</text>
        </g>

        {/* ══ HYBRID RAG RETRIEVER (Right) ══ */}
        <g className="ash1" style={{ transformOrigin: '430px 140px' }}>
          <polygon points="430,110 475,133 430,155 385,133" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="385,133 430,155 430,180 385,158" fill="#0369a1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="475,133 430,155 430,180 475,158" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="403" y="137" fontSize="8" fontWeight="800" fill="#ffffff" fontFamily="monospace">HYBRID RAG</text>
        </g>

        {/* Connections */}
        <line x1="155" y1="145" x2="180" y2="150" stroke="#818cf8" strokeWidth="2" className="ashdash" />
        <line x1="360" y1="150" x2="385" y2="145" stroke="#38bdf8" strokeWidth="2" className="ashdash" />

        {/* Zero Hallucination Pill */}
        <g className="ash2" style={{ transformOrigin: '270px 60px' }}>
          <rect x="200" y="45" width="140" height="26" rx="6" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
          <text x="210" y="62" fontSize="10" fontWeight="900" fill="#ffffff" fontFamily="sans-serif">ZERO HALLUCINATION</text>
        </g>
      </svg>
    </Box>
  );
}
