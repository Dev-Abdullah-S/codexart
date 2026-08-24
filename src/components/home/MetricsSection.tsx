'use client';

import * as React from 'react';
import { Container, Grid, Box, Typography } from '@mui/material';
import {
  Speed,
  WorkspacePremium,
  Star,
  SupportAgent,
} from '@mui/icons-material';

interface StatConfig {
  icon: React.ReactNode;
  target: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  color: string;
}

const stats: StatConfig[] = [
  {
    icon: <Speed sx={{ fontSize: 20 }} />,
    target: 99.4,
    decimals: 1,
    suffix: '%',
    label: 'On-Time Sprint Delivery',
    detail: 'Meticulous roadmap adherence across 100+ sprints',
    color: '#4f46e5',
  },
  {
    icon: <WorkspacePremium sx={{ fontSize: 20 }} />,
    target: 50,
    decimals: 0,
    suffix: '+',
    label: 'Enterprise Apps Launched',
    detail: 'Production platforms scaling to millions of requests',
    color: '#7c3aed',
  },
  {
    icon: <Star sx={{ fontSize: 20 }} />,
    target: 5.0,
    decimals: 1,
    suffix: '',
    label: 'Client Satisfaction',
    detail: 'Top-tier rating from Series-A to public companies',
    color: '#f59e0b',
  },
  {
    icon: <SupportAgent sx={{ fontSize: 20 }} />,
    target: 24,
    decimals: 0,
    suffix: '/7',
    label: 'Autonomous Reliability',
    detail: 'Automated monitoring & 99.99% uptime guaranteed',
    color: '#10b981',
  },
];

/**
 * Animated Counter Component
 * Triggers smooth ease-out count-up animation when inView turns true
 */
function AnimatedCounter({
  target,
  decimals,
  prefix = '',
  suffix = '',
  inView,
  duration = 2000,
}: {
  target: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
  duration?: number;
}) {
  const [count, setCount] = React.useState<number>(0);

  React.useEffect(() => {
    if (!inView) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const easeOutExpo = (t: number): number => {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    };

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutExpo(progress);
      const currentValue = easedProgress * target;

      setCount(currentValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [inView, target, duration]);

  const displayString = `${prefix}${count.toFixed(decimals)}${suffix}`;

  return <span>{displayString}</span>;
}

export default function MetricsSection() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component="section"
      ref={ref}
      sx={{
        py: { xs: 5, md: 7 },
        background: 'linear-gradient(135deg, #312e81 0%, #4338ca 50%, #4f46e5 100%)',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle shimmer overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.03) 50%, transparent 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 5s linear infinite',
          pointerEvents: 'none',
        }}
      />
      {/* Dot pattern overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={2}>
          {stats.map((stat, index) => (
            <Grid key={index} size={{ xs: 6, md: 3 }}>
              <Box
                sx={{
                  p: { xs: 2, md: 2.5 },
                  borderRadius: '14px',
                  bgcolor: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.75,
                  height: '100%',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 120}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 120}ms, background-color 0.2s ease, border-color 0.2s ease`,
                  boxShadow: '0 8px 24px -4px rgba(0,0,0,0.2)',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.12)',
                    transform: 'translateY(-3px)',
                    borderColor: 'rgba(255,255,255,0.3)',
                    boxShadow: '0 12px 30px -4px rgba(0,0,0,0.3)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '9px',
                    bgcolor: 'rgba(255,255,255,0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    mb: 0.5,
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {stat.icon}
                </Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    color: '#ffffff',
                    fontSize: { xs: '1.75rem', md: '2.2rem' },
                    lineHeight: 1.1,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  <AnimatedCounter
                    target={stat.target}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    inView={visible}
                    duration={1800}
                  />
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    color: 'rgba(255,255,255,0.9)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontSize: '0.65rem',
                  }}
                >
                  {stat.label}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, fontSize: '0.75rem' }}
                >
                  {stat.detail}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
