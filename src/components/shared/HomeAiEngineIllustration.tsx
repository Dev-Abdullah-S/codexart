'use client';

import * as React from 'react';
import { Box } from '@mui/material';

/**
 * HomeAiEngineIllustration
 * Unique SVG for Home AI Automation Section:
 * Features automated multi-agent ETL ingestion stream, vector indexing node, and live decision orchestrator
 */
export default function HomeAiEngineIllustration({ height = 340 }: { height?: number }) {
  return (
    <Box sx={{ width: '100%', height: { xs: 220, sm: 280, md: height }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 480 340" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <style>{`
            @keyframes ha1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
            @keyframes ha2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            @keyframes hapulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
            @keyframes hadash { to{stroke-dashoffset:-16} }
            .ha1{animation:ha1 4s ease-in-out infinite;}
            .ha2{animation:ha2 4.6s ease-in-out infinite 0.5s;}
            .hapulse{animation:hapulse 2s ease-in-out infinite;}
            .hadash{stroke-dasharray:6,4;animation:hadash 1.1s linear infinite;}
          `}</style>
        </defs>

        <pattern id="hadots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(79,70,229,0.12)" />
        </pattern>
        <rect width="480" height="340" fill="url(#hadots)" />

        {/* ══ CENTRAL STATEFUL DAG ORCHESTRATOR ══ */}
        <g className="ha1" style={{ transformOrigin: '240px 170px' }}>
          <polygon points="240,110 320,150 240,190 160,150" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="160,150 240,190 240,230 160,190" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="320,150 240,190 240,230 320,190" fill="#3730a3" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Inner DAG node matrix */}
          <circle cx="210" cy="150" r="5" fill="#818cf8" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="240" cy="140" r="6" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="270" cy="150" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="215" y1="150" x2="234" y2="142" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="246" y1="142" x2="265" y2="150" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="208" y="162" width="64" height="14" rx="3" fill="#1e1b4b" />
          <text x="215" y="172" fontSize="7" fontWeight="900" fill="#a5b4fc" fontFamily="monospace">DAG ENGINE</text>
        </g>

        {/* ══ INGESTION STREAM (Left) ══ */}
        <g className="ha2" style={{ transformOrigin: '95px 150px' }}>
          <polygon points="95,125 135,145 95,165 55,145" fill="#7c3aed" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="55,145 95,165 95,190 55,170" fill="#4c1d95" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="135,145 95,165 95,190 135,170" fill="#5b21b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Document Ingestion Flow */}
          <rect x="80" y="100" width="30" height="18" rx="2" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <line x1="85" y1="106" x2="105" y2="106" stroke="#7c3aed" strokeWidth="1.5" />
          <line x1="85" y1="111" x2="98" y2="111" stroke="#a78bfa" strokeWidth="1" />
        </g>

        {/* ══ VECTOR DB / pgvector CLUSTER (Right) ══ */}
        <g className="ha1" style={{ transformOrigin: '385px 150px' }}>
          <polygon points="385,125 425,145 385,165 345,145" fill="#0ea5e9" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="345,145 385,165 385,190 345,170" fill="#0369a1" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="425,145 385,165 385,190 425,170" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Vector Points */}
          <circle cx="375" cy="142" r="3" fill="#ffffff" />
          <circle cx="395" cy="145" r="3" fill="#38bdf8" />
          <circle cx="385" cy="152" r="3" fill="#7dd3fc" />
          <rect x="362" y="100" width="46" height="16" rx="3" fill="#0f172a" />
          <text x="368" y="111" fontSize="7" fontWeight="900" fill="#38bdf8" fontFamily="monospace">pgvector</text>
        </g>

        {/* ══ HUMAN-IN-THE-LOOP CHECKPOINT (Bottom) ══ */}
        <g className="ha2" style={{ transformOrigin: '240px 270px' }}>
          <polygon points="240,240 280,260 240,280 200,260" fill="#10b981" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="200,260 240,280 240,298 200,278" fill="#065f46" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="280,260 240,280 240,298 280,278" fill="#047857" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="240" cy="260" r="5" fill="#ffffff" />
          <polyline points="238,260 240,262 243,258" stroke="#065f46" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Connector lines */}
        <line x1="135" y1="155" x2="160" y2="160" stroke="#818cf8" strokeWidth="2" className="hadash" />
        <line x1="320" y1="160" x2="345" y2="155" stroke="#38bdf8" strokeWidth="2" className="hadash" />
        <line x1="240" y1="230" x2="240" y2="240" stroke="#34d399" strokeWidth="2" className="hadash" />

        {/* Floating status dots */}
        <circle cx="50" cy="80" r="4" fill="#7c3aed" stroke="#0f172a" strokeWidth="1.5" className="hapulse" />
        <circle cx="430" cy="80" r="4" fill="#0ea5e9" stroke="#0f172a" strokeWidth="1.5" className="hapulse" />
        <circle cx="430" cy="270" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" className="hapulse" />
      </svg>
    </Box>
  );
}
