'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Container,
  Box,
  Typography,
  Grid,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import {
  TrendingUp,
  ExternalLink,
} from 'lucide-react';
import CaseStudyModal, { CaseStudyData } from '@/components/shared/CaseStudyModal';
import { caseStudiesList } from '@/components/home/FeaturedWork';
import CaseStudyVanguardIllustration from '@/components/shared/CaseStudyVanguardIllustration';
import CaseStudyNexusIllustration from '@/components/shared/CaseStudyNexusIllustration';
import CaseStudyAuraIllustration from '@/components/shared/CaseStudyAuraIllustration';
import CaseStudyFintechIllustration from '@/components/shared/CaseStudyFintechIllustration';

export default function WorkPage() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = React.useState<CaseStudyData | null>(null);

  const categories = ['All', 'AI & Machine Learning', 'Enterprise Web Apps', 'Design Systems', 'Growth Engines'];

  const filteredProjects = activeTab === 'All'
    ? caseStudiesList
    : caseStudiesList.filter((item) => item.category === activeTab);

  return (
    <Box sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 4, md: 6 } }}>
          <Chip
            label="CURATED CASE STUDIES"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 1.5,
            }}
          >
            Proof of <span className="gradient-text">Engineered Impact</span>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
            Explore in-depth architectural case studies across multi-agent AI automation, high-scale SaaS web apps,
            and token-driven design systems.
          </Typography>
        </Box>

        {/* Filter Navigation */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              bgcolor: '#ffffff',
              p: 0.5,
              borderRadius: '12px',
              border: '1px solid #e8edf4',
              '& .MuiTab-root': {
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'none',
                minHeight: 38,
                px: 2,
                borderRadius: 1.5,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: '#ffffff',
                },
              },
              '& .MuiTabs-indicator': {
                display: 'none',
              },
            }}
          >
            {categories.map((cat) => (
              <Tab key={cat} label={cat} value={cat} />
            ))}
          </Tabs>
        </Box>

        {/* Project Grid: Professional 3-Column Proportions */}
        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Box
                onClick={() => setSelectedCaseStudy(project)}
                sx={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  bgcolor: '#ffffff',
                  border: '1px solid #e8edf4',
                  cursor: 'pointer',
                  transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.05)',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 28px -6px rgba(79, 70, 229, 0.12)',
                    borderColor: '#c7d2fe',
                    '& .work-img': {
                      transform: 'scale(1.04)',
                    },
                  },
                }}
              >
                {/* Visual SVG Header */}
                <Box sx={{ position: 'relative', width: '100%', height: 180, bgcolor: project.id === 'cognitive-engine' ? 'rgba(79, 70, 229, 0.04)' : project.id === 'design-system-core' ? '#f5f3ff' : project.id === 'saas-command-center' ? 'rgba(14, 165, 233, 0.04)' : 'rgba(16, 185, 129, 0.04)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {project.id === 'cognitive-engine' && <CaseStudyVanguardIllustration height={180} />}
                  {project.id === 'saas-command-center' && <CaseStudyNexusIllustration height={180} />}
                  {project.id === 'design-system-core' && <CaseStudyAuraIllustration height={180} />}
                  {project.id === 'fintech-growth-flywheel' && <CaseStudyFintechIllustration height={180} />}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      right: 12,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.92)',
                        color: '#0f172a',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        height: 22,
                        backdropFilter: 'blur(6px)',
                        border: '1px solid #e2e8f0',
                      }}
                    />
                    <Chip
                      icon={<TrendingUp size={12} className="text-emerald-500" />}
                      label={project.metrics[0].value}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.92)',
                        color: '#10b981',
                        fontWeight: 800,
                        fontSize: '0.65rem',
                        height: 22,
                        backdropFilter: 'blur(6px)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                      }}
                    />
                  </Box>
                </Box>

                {/* Card Content & Details */}
                <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 1.5 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: '0.04em' }}>
                    {project.client}
                  </Typography>

                  <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.3, fontSize: '1rem', color: 'text.primary' }}>
                    {project.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: '0.85rem',
                      lineHeight: 1.55,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {project.summary}
                  </Typography>

                  {/* Metrics Bar (4 Mini Boxes) */}
                  <Grid container spacing={1} sx={{ mt: 'auto', pt: 1 }}>
                    {project.metrics.map((m, i) => (
                      <Grid key={i} size={{ xs: 6, sm: 3 }}>
                        <Box
                          sx={{
                            p: 0.75,
                            borderRadius: 1.5,
                            bgcolor: (theme) => (theme.palette.mode === 'light' ? '#f8fafc' : '#141d33'),
                            border: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#e2e8f0' : 'rgba(255,255,255,0.05)'}`,
                            textAlign: 'center',
                          }}
                        >
                          <Typography variant="caption" color="primary.main" sx={{ fontWeight: 800, fontSize: '0.8rem', display: 'block' }}>
                            {m.value}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {m.label}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  {/* Card Footer */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 1, borderTop: (theme) => `1px solid ${theme.palette.mode === 'light' ? '#f1f5f9' : 'rgba(255,255,255,0.06)'}` }}>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                      {project.techStack.slice(0, 3).map((tech) => (
                        <Chip key={tech} label={tech} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20, px: 0.25 }} />
                      ))}
                    </Box>
                    <Typography variant="caption" color="primary.main" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 700, fontSize: '0.75rem' }}>
                      View Study <ExternalLink size={12} />
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Case Study Modal */}
      <CaseStudyModal
        open={Boolean(selectedCaseStudy)}
        onClose={() => setSelectedCaseStudy(null)}
        caseStudy={selectedCaseStudy}
      />
    </Box>
  );
}
