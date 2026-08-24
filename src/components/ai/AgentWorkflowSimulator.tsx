'use client';

import * as React from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  LinearProgress,
  Paper,
} from '@mui/material';
import {
  PlayArrow,
  Refresh,
  CheckCircle,
  AccountTree,
  Storage,
  Psychology,
  Code,
  FactCheck,
} from '@mui/icons-material';

interface SimulationStep {
  name: string;
  role: string;
  icon: React.ReactNode;
  status: 'idle' | 'running' | 'completed';
  latency: string;
  output: string;
}

const initialSteps: SimulationStep[] = [
  {
    name: 'Planner Agent',
    role: 'Orchestrator & Task Decomposition',
    icon: <AccountTree fontSize="small" />,
    status: 'idle',
    latency: '120ms',
    output: 'Decomposed operational goal into 4 deterministic asynchronous sub-tasks with dependency graph.',
  },
  {
    name: 'Ingestion & OCR Agent',
    role: 'Unstructured Data Normalizer',
    icon: <Storage fontSize="small" />,
    status: 'idle',
    latency: '340ms',
    output: 'Extracted 142 structured JSON fields from 18 mixed PDF/image invoices with 100% schema alignment.',
  },
  {
    name: 'Hybrid RAG Synthesizer',
    role: 'Vector & Contextual Reranking',
    icon: <Psychology fontSize="small" />,
    status: 'idle',
    latency: '210ms',
    output: 'Queried 2.4M enterprise vectors with reciprocal rank fusion (RRF) score: 0.984.',
  },
  {
    name: 'Code & Execution Agent',
    role: 'Deterministic Engine Writer',
    icon: <Code fontSize="small" />,
    status: 'idle',
    latency: '480ms',
    output: 'Generated validated transactional ledger entries and dispatched webhooks to core ERP API.',
  },
  {
    name: 'QA & Compliance Verifier',
    role: 'Strict Guardrails & Audit Logger',
    icon: <FactCheck fontSize="small" />,
    status: 'idle',
    latency: '95ms',
    output: 'Passed all 16 compliance rules, verified mathematical parity, and generated tamper-proof hash.',
  },
];

export default function AgentWorkflowSimulator() {
  const [steps, setSteps] = React.useState<SimulationStep[]>(initialSteps);
  const [isRunning, setIsRunning] = React.useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = React.useState<number>(-1);

  const startSimulation = () => {
    setIsRunning(true);
    setCurrentStepIndex(0);
    setSteps(initialSteps.map((s) => ({ ...s, status: 'idle' })));
  };

  React.useEffect(() => {
    if (!isRunning || currentStepIndex < 0 || currentStepIndex >= steps.length) {
      if (currentStepIndex >= steps.length) {
        setIsRunning(false);
      }
      return;
    }

    // Set current step to running
    setSteps((prev) =>
      prev.map((step, idx) =>
        idx === currentStepIndex ? { ...step, status: 'running' } : step
      )
    );

    const timer = setTimeout(() => {
      setSteps((prev) =>
        prev.map((step, idx) =>
          idx === currentStepIndex ? { ...step, status: 'completed' } : step
        )
      );
      setCurrentStepIndex((prev) => prev + 1);
    }, 700);

    return () => clearTimeout(timer);
  }, [isRunning, currentStepIndex, steps.length]);

  return (
    <Box
      sx={{
        p: { xs: 3, sm: 5, md: 6 },
        borderRadius: 2.5,
        bgcolor: (theme) => (theme.palette.mode === 'light' ? '#ffffff' : '#0f172a'),
        border: '1px solid rgba(79, 70, 229, 0.25)',
        boxShadow: '0 20px 50px -10px rgba(79, 70, 229, 0.15)',
        mb: { xs: 8, md: 10 },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, mb: 4, gap: 2 }}>
        <Box>
          <Chip label="LIVE PIPELINE SIMULATOR" size="small" color="primary" sx={{ fontWeight: 800, mb: 1 }} />
          <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
            Multi-Agent Autonomous Execution Engine
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Simulate a real-time autonomous enterprise transaction across 5 specialized agent nodes.
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="large"
          disabled={isRunning}
          onClick={startSimulation}
          startIcon={isRunning ? <Refresh className="animate-spin" /> : <PlayArrow />}
          sx={{ py: 1.5, px: 3.5, fontWeight: 800, borderRadius: 2.5 }}
        >
          {isRunning ? 'Running Agents...' : 'Simulate Multi-Agent Run'}
        </Button>
      </Box>

      {/* Steps Pipeline */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {steps.map((step, idx) => {
          const isCurrent = step.status === 'running';
          const isDone = step.status === 'completed';

          return (
            <Paper
              key={step.name}
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: `1.5px solid ${
                  isCurrent
                    ? '#4f46e5'
                    : isDone
                    ? 'rgba(16, 185, 129, 0.4)'
                    : 'rgba(125, 125, 125, 0.15)'
                }`,
                bgcolor: isCurrent
                  ? (theme) =>
                      theme.palette.mode === 'light'
                        ? 'rgba(79, 70, 229, 0.05)'
                        : 'rgba(99, 102, 241, 0.12)'
                  : isDone
                  ? (theme) =>
                      theme.palette.mode === 'light'
                        ? 'rgba(16, 185, 129, 0.03)'
                        : 'rgba(16, 185, 129, 0.06)'
                  : 'transparent',
                transition: 'all 0.3s ease',
              }}
            >
              <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: 2,
                        bgcolor: isDone ? 'success.main' : isCurrent ? 'primary.main' : 'rgba(125,125,125,0.2)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {isDone ? <CheckCircle fontSize="small" /> : step.icon}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                        {step.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {step.role}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  {isDone ? (
                    <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600, display: 'block' }}>
                      {step.output}
                    </Typography>
                  ) : isCurrent ? (
                    <Box sx={{ width: '100%' }}>
                      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, mb: 0.5, display: 'block' }}>
                        Executing neural inference &amp; state consensus...
                      </Typography>
                      <LinearProgress color="primary" sx={{ height: 6, borderRadius: 3 }} />
                    </Box>
                  ) : (
                    <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                      Standing by for orchestrator dispatch...
                    </Typography>
                  )}
                </Grid>

                <Grid size={{ xs: 12, sm: 2 }} sx={{ textAlign: { sm: 'right' } }}>
                  <Chip
                    label={isDone ? `Done (${step.latency})` : isCurrent ? 'Active' : 'Queued'}
                    size="small"
                    color={isDone ? 'success' : isCurrent ? 'primary' : 'default'}
                    sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                  />
                </Grid>
              </Grid>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
