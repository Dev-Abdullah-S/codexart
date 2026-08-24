'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Chip,
  Grid,
  Card,
  Button,
} from '@mui/material';
import {
  Gavel,
  CheckCircle,
  ArrowForward,
  Email,
  Phone,
  VerifiedUser,
} from '@mui/icons-material';

const termsSections = [
  {
    id: 'engagement-model',
    title: '1. Master Services Agreement & Scope of Work (SOW)',
    content: `All design, web engineering, and AI automation services provided by CodexArt are governed by mutually executed Statements of Work (SOWs). Each SOW specifies the sprint deliverables, engineering stack, milestone acceptance criteria, and fee structure. Any out-of-scope feature requests are handled via formal sprint change orders to prevent timeline deviation.`,
  },
  {
    id: 'ip-transfer',
    title: '2. Intellectual Property Assignment',
    content: `Upon full payment of invoice milestones, CodexArt transfers 100% of all worldwide right, title, and interest in and to the custom work product (including frontend components, backend APIs, database schemas, Figma variable files, and custom prompt/RAG chains) to the Client. Open-source libraries (e.g., React, Next.js, Material UI, LangChain) remain licensed under their respective MIT/Apache licenses.`,
  },
  {
    id: 'sprint-guarantees',
    title: '3. Sprint Delivery & Acceptance Standards',
    content: `Each 2-week sprint concludes with a live staging demo and code repository PR review. Clients have a standard 7-calendar-day acceptance window to review and request bug remediation aligned with the agreed milestone acceptance criteria.`,
  },
  {
    id: 'payment-invoicing',
    title: '4. Fees, Invoicing & Retainers',
    content: `Fixed-sprint and dedicated studio engagements are billed on a milestone or bi-weekly retainer basis. Invoices are payable within 7 business days via Stripe wire transfer, ACH, or major corporate credit cards. Work commences upon clearance of the initial sprint retainer.`,
  },
  {
    id: 'confidentiality-nda',
    title: '5. Confidentiality & Non-Disclosure',
    content: `Both parties agree to hold all proprietary technical architectures, business models, financial data, and unreleased product roadmaps in strict confidence for a period of not less than 5 years following disclosure, under a standard bilateral Non-Disclosure Agreement (NDA).`,
  },
  {
    id: 'warranty-liability',
    title: '6. Engineering Warranty & Limitation of Liability',
    content: `CodexArt provides a complimentary 30-day post-launch warranty covering bug fixes and critical security patch remediation for delivered code. CodexArt’s aggregate liability under any engagement shall not exceed the total fees paid by the client under the applicable SOW during the preceding three-month period.`,
  },
  {
    id: 'legal-contact',
    title: '7. Legal Contact & Notices',
    content: `Formal legal notices and contract execution inquiries may be directed to legal@codexart.studio or +92 328 9651998.`,
  },
];

export default function TermsPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 700, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Chip
            label="MASTER SERVICES AGREEMENT"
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
            Terms &amp; Conditions
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
            Effective Date: January 1, 2026 &bull; Standard Commercial Studio Terms
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Quick Summary Sidebar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ position: { md: 'sticky' }, top: 90, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Card sx={{ p: 3, borderRadius: '14px', border: '1px solid #e8edf4', boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.05)' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}>
                  <Gavel sx={{ color: '#4f46e5', fontSize: 22 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    Studio Terms Summary
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {[
                    'Fixed 2-Week Sprint Deliverables',
                    '100% IP Transfer Upon Payment',
                    '30-Day Post-Launch Bug Warranty',
                    '5-Year Mutual Confidentiality',
                    'Stripe & Direct Wire Invoicing',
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

              {/* Direct Contract Contact */}
              <Card sx={{ p: 2.5, borderRadius: '14px', bgcolor: 'rgba(79, 70, 229, 0.04)', border: '1px solid rgba(79, 70, 229, 0.15)' }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: '#4f46e5', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', mb: 1 }}>
                  Legal &amp; Contracts Desk
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Email sx={{ fontSize: 16, color: '#4f46e5' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#0f172a' }}>
                      legal@codexart.studio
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

          {/* Main Terms Clauses */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
              {termsSections.map((sec) => (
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
                    Start a Project Under Standard SOW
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
