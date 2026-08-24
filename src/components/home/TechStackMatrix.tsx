'use client';

import * as React from 'react';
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
  Code,
  Server,
  Cpu,
  Cloud,
  Palette,
} from 'lucide-react';

const stackData = {
  frontend: {
    label: 'Frontend & UI',
    icon: <Code size={18} />,
    items: [
      { name: 'Next.js 15', detail: 'App Router, Server Components & Streaming SSR', tag: 'Core Framework' },
      { name: 'React 19', detail: 'Concurrent Mode, Server Actions & Optimistic Hooks', tag: 'UI Library' },
      { name: 'TypeScript 5', detail: 'Strict static typing & end-to-end type safety', tag: 'Language' },
      { name: 'Material UI (MUI)', detail: 'Enterprise-grade component architecture & design tokens', tag: 'Component UI' },
      { name: 'Tailwind CSS v4', detail: 'High-performance utility-first styling with zero runtime', tag: 'CSS Engine' },
      { name: 'Framer Motion', detail: '60fps GPU-accelerated declarative physics animations', tag: 'Motion Engine' },
    ],
  },
  ai: {
    label: 'AI & Intelligence',
    icon: <Cpu size={18} />,
    items: [
      { name: 'LangChain & LangGraph', detail: 'Autonomous multi-agent orchestration & stateful DAGs', tag: 'Agent Orchestrator' },
      { name: 'OpenAI GPT-4o / Claude 3.5', detail: 'Custom structured outputs & few-shot fine-tuning', tag: 'Frontier Models' },
      { name: 'Pinecone / Qdrant', detail: 'Low-latency hybrid vector index & reciprocal rank fusion', tag: 'Vector Database' },
      { name: 'FastAPI & PyTorch', detail: 'Async Python microservices with high concurrency', tag: 'ML Backend' },
      { name: 'LlamaIndex', detail: 'Data connectors & hierarchical document indexing', tag: 'RAG Pipeline' },
      { name: 'Ollama & vLLM', detail: 'Self-hosted on-premise private model inference', tag: 'Private AI' },
    ],
  },
  backend: {
    label: 'Backend & APIs',
    icon: <Server size={18} />,
    items: [
      { name: 'Node.js & Express', detail: 'Event-driven, high-throughput microservices', tag: 'Runtime' },
      { name: 'PostgreSQL & Prisma', detail: 'Relational integrity with type-safe schema migrations', tag: 'Database' },
      { name: 'Redis', detail: 'In-memory caching, rate-limiting & pub/sub queues', tag: 'Cache & Queue' },
      { name: 'GraphQL & REST', detail: 'Schema-driven federation and high-speed RESTful endpoints', tag: 'API Layer' },
      { name: 'Socket.IO / WebSockets', detail: 'Bi-directional real-time communication & state sync', tag: 'Real-Time' },
      { name: 'Stripe & Auth0', detail: 'Secure payment routing & enterprise SAML/SSO authentication', tag: 'Enterprise Auth' },
    ],
  },
  cloud: {
    label: 'Cloud & DevOps',
    icon: <Cloud size={18} />,
    items: [
      { name: 'Vercel Enterprise', detail: 'Global edge network, incremental static regeneration', tag: 'Edge Hosting' },
      { name: 'AWS (ECS, Lambda, S3)', detail: 'Scalable cloud infrastructure & automated backups', tag: 'Cloud Platform' },
      { name: 'Docker & Kubernetes', detail: 'Containerized reproducible microservice topologies', tag: 'Containerization' },
      { name: 'GitHub Actions', detail: 'Automated CI/CD with linting, testing & staging previews', tag: 'DevOps' },
      { name: 'Datadog & Sentry', detail: 'Real-time APM telemetry, distributed tracing & error triage', tag: 'Observability' },
      { name: 'Cloudflare Zero Trust', detail: 'DDoS mitigation, WAF security & edge caching', tag: 'Security' },
    ],
  },
};

type StackCategory = keyof typeof stackData;

export default function TechStackMatrix() {
  const [activeCategory, setActiveCategory] = React.useState<StackCategory>('frontend');

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 9 },
        bgcolor: '#f8fafc',
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: 5 }}>
          <Chip
            label="PRODUCTION ARSENAL"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.68rem' }}
          />
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 1,
              color: '#0f172a',
            }}
          >
            Engineered on Battle-Tested Modern Technologies
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
            We do not compromise on technical integrity. Every tool in our stack is chosen for performance,
            maintainability, and infinite horizontal scalability.
          </Typography>
        </Box>

        {/* Category Switcher Tabs */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Tabs
            value={activeCategory}
            onChange={(_, val) => setActiveCategory(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              bgcolor: '#ffffff',
              p: 0.5,
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              '& .MuiTab-root': {
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'none',
                minHeight: 38,
                px: 2,
                borderRadius: '8px',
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
            {(Object.keys(stackData) as StackCategory[]).map((key) => (
              <Tab
                key={key}
                label={stackData[key].label}
                value={key}
                icon={stackData[key].icon}
                iconPosition="start"
              />
            ))}
          </Tabs>
        </Box>

        <Grid container spacing={2}>
          {stackData[activeCategory].items.map((item, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: '12px',
                  bgcolor: '#ffffff',
                  border: '1px solid #e8edf4',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.25,
                  boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.06)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#c7d2fe',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 20px -4px rgba(79, 70, 229, 0.12)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                  <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 800, fontSize: '0.9rem', lineHeight: 1.3 }}>
                    {item.name}
                  </Typography>
                  <Chip
                    label={item.tag}
                    size="small"
                    sx={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      height: 20,
                      bgcolor: 'rgba(79, 70, 229, 0.08)',
                      color: '#4f46e5',
                      flexShrink: 0,
                    }}
                  />
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6, fontSize: '0.8rem' }}>
                  {item.detail}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
