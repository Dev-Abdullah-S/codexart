'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Chip,
  Divider,
  Grid,
  Card,
  Button,
} from '@mui/material';
import {
  Shield,
  Lock,
  Policy,
  ArrowForward,
  CheckCircle,
  Email,
  Phone,
} from '@mui/icons-material';

const sections = [
  {
    id: 'data-sovereignty',
    title: '1. Client Data Sovereignty & IP Ownership',
    content: `CodexArt operates as a pure execution studio. Under all client engagements, 100% of the proprietary source code, database architectures, trained model weights, and business logic created during the engagement belong exclusively to the client upon final settlement. We do not claim any lingering licenses or rights over your IP.`,
  },
  {
    id: 'ai-training-policy',
    title: '2. Zero-Retention AI Pipeline Policy',
    content: `We strictly mandate that no client data, proprietary documents, API payloads, or user interactions processed through our AI automation systems are ever fed back into third-party frontier model training corpora (including OpenAI, Anthropic, or Google Cloud LLMs). We configure zero-retention enterprise API endpoints and private VPC deployments (via vLLM/Ollama) to guarantee air-gapped data sovereignty.`,
  },
  {
    id: 'information-collected',
    title: '3. Information We Collect',
    content: `When you engage with CodexArt via our contact forms, interactive estimators, or partner discovery calls, we collect contact credentials (name, enterprise email, phone number) and high-level architectural requirements necessary to prepare project briefs, NDAs, and scoping proposals. We never sell, lease, or monetize client contact data.`,
  },
  {
    id: 'security-standards',
    title: '4. Enterprise Security & Encryption',
    content: `All client communications, staging deployments, and repository transfers are encrypted using TLS 1.3 in transit and AES-256 at rest. Our infrastructure leverages SOC2-compliant cloud providers (AWS, Cloudflare, and Vercel Enterprise) with granular role-based access control (RBAC).`,
  },
  {
    id: 'cookies-telemetry',
    title: '5. Analytics & Telemetry',
    content: `Our website utilizes privacy-friendly, anonymized telemetry (via privacy-compliant analytics engines) to monitor Core Web Vitals speed and page rendering performance. We do not use intrusive cross-site ad-tracking cookies or third-party behavioral pixels.`,
  },
  {
    id: 'contact-privacy',
    title: '6. Privacy Officer & Inquiries',
    content: `For any questions regarding this Privacy Policy, NDA enforcement, or data deletion requests, please contact our Data Governance Officer at privacy@codexart.studio or call our partner line at +92 328 9651998.`,
  },
];

export default function PrivacyPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 700, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Chip
            label="ENTERPRISE DATA GOVERNANCE"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.68rem' }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.8rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 1.5,
              color: '#0f172a',
            }}
          >
            Privacy Policy &amp; Data Sovereignty
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
            Effective Date: January 1, 2026 &bull; Last Revised: August 2026
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Quick Summary Sidebar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ position: { md: 'sticky' }, top: 90, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Card sx={{ p: 3, borderRadius: '14px', border: '1px solid #e8edf4', boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.05)' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}>
                  <Shield sx={{ color: '#4f46e5', fontSize: 22 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    Core Privacy Guarantees
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {[
                    '100% Client IP Ownership Transfer',
                    'Zero-Data-Retention LLM Pipelines',
                    'Strict Mutual NDA Execution',
                    'No Third-Party Ad Tracker Cookies',
                    'AES-256 Storage & TLS 1.3 In Transit',
                  ].map((item, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <CheckCircle sx={{ fontSize: 16, color: '#10b981', mt: 0.2 }} />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#334155', fontSize: '0.8rem' }}>
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Card>

              {/* Direct Privacy Contact */}
              <Card sx={{ p: 2.5, borderRadius: '14px', bgcolor: 'rgba(79, 70, 229, 0.04)', border: '1px solid rgba(79, 70, 229, 0.15)' }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: '#4f46e5', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', mb: 1 }}>
                  Data Protection Officer
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Email sx={{ fontSize: 16, color: '#4f46e5' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0f172a' }}>
                      privacy@codexart.studio
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Phone sx={{ fontSize: 16, color: '#4f46e5' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0f172a' }}>
                      +92 328 9651998
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Box>
          </Grid>

          {/* Main Legal Clauses */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
              {sections.map((sec) => (
                <Card
                  key={sec.id}
                  id={sec.id}
                  sx={{
                    p: { xs: 2.5, sm: 3.5 },
                    borderRadius: '14px',
                    bgcolor: '#ffffff',
                    border: '1px solid #e8edf4',
                    boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, fontSize: { xs: '1.1rem', sm: '1.25rem' }, color: '#0f172a' }}>
                    {sec.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.9rem' }}>
                    {sec.content}
                  </Typography>
                </Card>
              ))}

              <Box sx={{ textAlign: 'center', pt: 2 }}>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    endIcon={<ArrowForward />}
                    sx={{ py: 1.25, px: 3, fontWeight: 700, borderRadius: '10px' }}
                  >
                    Request Custom Enterprise NDA
                  </Button>
                </Link>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
