'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * PillarAiAutomationIllustration
 * Unique SVG for Services Pillar 1: AI Automation & Multi-Agent Systems
 * Features: LangGraph asynchronous consensus loop, hybrid RAG retriever, JSON schema validator
 */
export default function PillarAiAutomationIllustration({ height = 260 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 200, sm: 240, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 440 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes pa1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
            @keyframes padash { to{stroke-dashoffset:-14} }
            .pa1{animation:pa1 4s ease-in-out infinite;}
            .padash{stroke-dasharray:5,3;animation:padash 1s linear infinite;}
          `}</style>
        </defs>

        {/* ══ DUAL MULTI-AGENT LOOP ══ */}
        <g className="pa1" style={{ transformOrigin: '150px 130px' }}>
          <polygon points="150,95 195,118 150,140 105,118" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="105,118 150,140 150,165 105,142" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="195,118 150,140 150,165 195,142" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="123" y="122" fontSize="8" fontWeight="900" fill="#ffffff" fontFamily="monospace">AGENT-A</text>
        </g>

        <g className="pa1" style={{ transformOrigin: '290px 130px' }}>
          <polygon points="290,95 335,118 290,140 245,118" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="245,118 290,140 290,165 245,142" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="335,118 290,140 290,165 335,142" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="263" y="122" fontSize="8" fontWeight="900" fill="#ffffff" fontFamily="monospace">AGENT-B</text>
        </g>

        {/* Bi-directional Loop Lines */}
        <path d="M195,120 Q220,95 245,120" fill="none" stroke="#818cf8" strokeWidth="2" className="padash" />
        <path d="M245,140 Q220,165 195,140" fill="none" stroke="#34d399" strokeWidth="2" className="padash" />

        {/* JSON Validator Badge */}
        <rect x="180" y="195" width="80" height="24" rx="5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <text x="188" y="211" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="monospace">JSON VALID</text>
      </svg>
    </Box>
  );
}
