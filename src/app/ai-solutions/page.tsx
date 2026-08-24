'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Slider,
  Chip,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import {
  AutoAwesome,
  RocketLaunch,
  Speed,
  TrendingUp,
  Psychology,
  AccountTree,
  Security,
  CheckCircle,
} from '@mui/icons-material';
import AgentWorkflowSimulator from '@/components/ai/AgentWorkflowSimulator';
import AiSolutionsHeroIllustration from '@/components/shared/AiSolutionsHeroIllustration';

const aiCapabilities = [
  {
    title: 'Autonomous Multi-Agent Networks',
    description:
      'We architect stateful, asynchronous agent networks (using LangGraph, CrewAI, and Celery) where specialized agents communicate, plan, critique, and execute complex workflows without bottlenecks.',
    icon: <AccountTree sx={{ fontSize: 28, color: 'primary.main' }} />,
    tag: 'LangGraph & DAGs',
  },
  {
    title: 'Zero-Hallucination Enterprise RAG',
    description:
      'Hybrid semantic vector search + BM25 keyword matching + Cohere reranking over millions of unstructured PDFs, SQL records, and API endpoints with strict citation traceability.',
    icon: <Psychology sx={{ fontSize: 28, color: 'primary.main' }} />,
    tag: 'Vector & Rerank',
  },
  {
    title: 'Private On-Premise LLM Deployment',
    description:
      'For clients with strict data sovereignty mandates, we deploy and fine-tune open-weights models (Llama 3.3, Mistral, DeepSeek) inside your private VPC with vLLM & Ollama.',
    icon: <Security sx={{ fontSize: 28, color: 'primary.main' }} />,
    tag: 'Air-Gapped Private AI',
  },
];

export default function AiSolutionsPage() {
  // ROI Calculator States
  const [teamSize, setTeamSize] = React.useState<number>(8); // Number of employees in operational role
  const [hourlyRate, setHourlyRate] = React.useState<number>(45); // Average hourly wage ($)
  const [weeklyHoursPerPerson, setWeeklyHoursPerPerson] = React.useState<number>(15); // Repetitive hours per week
  const [automationRate, setAutomationRate] = React.useState<number>(70); // Automation percentage (%)

  // Financial Calculations
  const weeklyRepetitiveHoursTotal = teamSize * weeklyHoursPerPerson;
  const annualManualCost = weeklyRepetitiveHoursTotal * hourlyRate * 52;
  const annualHoursSaved = Math.round(weeklyRepetitiveHoursTotal * (automationRate / 100) * 52);
  const annualDollarsSaved = Math.round(annualManualCost * (automationRate / 100));
  const estimatedPaybackMonths = Math.max(1.2, Math.round((28000 / (annualDollarsSaved / 12)) * 10) / 10);

  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 740, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Chip
            label="AUTONOMOUS SYSTEMS & MULTI-AGENT ORCHESTRATION"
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
              mb: 2,
            }}
          >
            Engineering Deterministic <span className="gradient-text">Autonomous AI Pipelines</span>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem', lineHeight: 1.65 }}>
            We architect enterprise agentic workflows, multi-modal LLM applications, and private vector pipelines
            engineered to eliminate manual operational friction.
          </Typography>
        </Box>

        {/* Hero Visual Asset - Interactive Animated MongoDB-Style Graphic */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            borderRadius: '14px',
            overflow: 'hidden',
            mb: { xs: 5, md: 7 },
            bgcolor: 'rgba(79, 70, 229, 0.04)',
            border: '1px solid #e8edf4',
            boxShadow: '0 12px 36px -8px rgba(79, 70, 229, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: { xs: 1, md: 2 },
          }}
        >
          <AiSolutionsHeroIllustration height={320} />
        </Box>

        {/* 3 AI Capabilities Grid */}
        <Grid container spacing={3} sx={{ mb: { xs: 6, md: 8 } }}>
          {aiCapabilities.map((cap, i) => (
            <Grid key={i} size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  p: { xs: 2.5, md: 3 },
                  borderRadius: '14px',
                  bgcolor: '#ffffff',
                  border: '1px solid #e8edf4',
                  boxShadow: '0 2px 12px -2px rgba(15, 23, 42, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                  transition: 'all 0.22s ease',
                  '&:hover': {
                    borderColor: '#c7d2fe',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 24px -4px rgba(79, 70, 229, 0.12)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: 1.5,
                      bgcolor: (theme) =>
                        theme.palette.mode === 'light' ? 'rgba(79, 70, 229, 0.08)' : 'rgba(99, 102, 241, 0.15)',
                    }}
                  >
                    {cap.icon}
                  </Box>
                  <Chip label={cap.tag} size="small" sx={{ fontWeight: 700, fontSize: '0.65rem', height: 22 }} />
                </Box>
                <Typography variant="h6" color="text.primary" sx={{ fontWeight: 800 }}>
                  {cap.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, flexGrow: 1, fontSize: '0.85rem' }}>
                  {cap.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Live Interactive Multi-Agent Simulator */}
        <AgentWorkflowSimulator />

        {/* Interactive AI ROI Calculator Widget */}
        <Box
          id="roi-calculator"
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4.5 },
            borderRadius: '14px',
            bgcolor: '#ffffff',
            border: '1.5px solid rgba(79, 70, 229, 0.25)',
            boxShadow: '0 15px 35px -10px rgba(79, 70, 229, 0.2)',
            mb: { xs: 5, md: 7 },
          }}
        >
          <Box sx={{ textAlign: 'center', maxWidth: 660, mx: 'auto', mb: 4 }}>
            <Chip label="INTERACTIVE ROI SIMULATOR" size="small" color="primary" sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }} />
            <Typography variant="h2" gutterBottom sx={{ fontWeight: 800, letterSpacing: "-0.03em", fontSize: { xs: '1.5rem', md: '2rem' } }}>
              Calculate Your Operational AI Savings
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
              Adjust the sliders below to estimate your company’s annual hours reclaimed and gross financial return.
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'center' }}>
            {/* Sliders Column */}
            <Grid size={{ xs: 12, lg: 7 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {/* Slider 1: Team Size */}
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Team Size Performing Manual Tasks:
                    </Typography>
                    <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 800 }}>
                      {teamSize} Employees
                    </Typography>
                  </Box>
                  <Slider
                    value={teamSize}
                    min={1}
                    max={50}
                    onChange={(_, val) => setTeamSize(val as number)}
                    sx={{ color: 'primary.main' }}
                  />
                </Box>

                {/* Slider 2: Hourly Rate */}
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Average Loaded Hourly Cost:
                    </Typography>
                    <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 800 }}>
                      ${hourlyRate} / hour
                    </Typography>
                  </Box>
                  <Slider
                    value={hourlyRate}
                    min={20}
                    max={150}
                    step={5}
                    onChange={(_, val) => setHourlyRate(val as number)}
                    sx={{ color: 'primary.main' }}
                  />
                </Box>

                {/* Slider 3: Repetitive Hours */}
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Repetitive Manual Hours per Person / Week:
                    </Typography>
                    <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 800 }}>
                      {weeklyHoursPerPerson} Hours / week
                    </Typography>
                  </Box>
                  <Slider
                    value={weeklyHoursPerPerson}
                    min={5}
                    max={35}
                    onChange={(_, val) => setWeeklyHoursPerPerson(val as number)}
                    sx={{ color: 'primary.main' }}
                  />
                </Box>

                {/* Slider 4: Automation Target */}
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Target Automation Efficiency:
                    </Typography>
                    <Typography variant="subtitle1" color="success.main" sx={{ fontWeight: 800 }}>
                      {automationRate}% Automated
                    </Typography>
                  </Box>
                  <Slider
                    value={automationRate}
                    min={40}
                    max={90}
                    step={5}
                    onChange={(_, val) => setAutomationRate(val as number)}
                    sx={{ color: '#10b981' }}
                  />
                </Box>
              </Box>
            </Grid>

            {/* Results Column */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: 2.5,
                  background: (theme) =>
                    theme.palette.mode === 'light'
                      ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)'
                      : 'linear-gradient(135deg, #0b1329 0%, #1e1b4b 100%)',
                  color: '#ffffff',
                  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                }}
              >
                <Box>
                  <Typography variant="caption" sx={{ color: '#a5b4fc', fontWeight: 800, textTransform: 'uppercase' }}>
                    Projected Annual Savings
                  </Typography>
                  <Typography variant="h2" sx={{ mt: 0.5, fontWeight: 900, letterSpacing: "-0.04em" }}>
                    ${annualDollarsSaved.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    Recurring operational capital returned to your bottom line.
                  </Typography>
                </Box>

                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.15)' }} />

                <Grid container spacing={2}>
                  <Grid size={6}>
                    <Typography variant="caption" sx={{ color: '#a5b4fc', fontWeight: 700, display: 'block' }}>
                      Hours Saved / Year
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>
                      {annualHoursSaved.toLocaleString()} hrs
                    </Typography>
                  </Grid>
                  <Grid size={6}>
                    <Typography variant="caption" sx={{ color: '#a5b4fc', fontWeight: 700, display: 'block' }}>
                      Payback Period
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#34d399', fontWeight: 800 }}>
                      ~{estimatedPaybackMonths} Months
                    </Typography>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 'auto', pt: 1 }}>
                  <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button
                      variant="contained"
                      fullWidth
                      size="large"
                      startIcon={<RocketLaunch />}
                      sx={{
                        py: 1.75,
                        fontWeight: 800,
                        bgcolor: '#ffffff',
                        color: '#312e81',
                        borderRadius: 2.5,
                        '&:hover': { bgcolor: '#f1f5f9' },
                      }}
                    >
                      Build My Autonomous AI Pipeline
                    </Button>
                  </Link>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
