'use client';

import * as React from 'react';
import { Box, Fab, Tooltip } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';

export default function ScrollToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: { xs: 20, md: 28 },
        right: { xs: 16, md: 28 },
        zIndex: 999,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.85)',
        transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <Tooltip title="Back to top" placement="left" arrow>
        <Fab
          size="small"
          onClick={scrollUp}
          aria-label="Scroll to top"
          sx={{
            width: 40,
            height: 40,
            bgcolor: '#4f46e5',
            color: '#ffffff',
            boxShadow: '0 4px 14px -3px rgba(79, 70, 229, 0.5)',
            '&:hover': {
              bgcolor: '#4338ca',
              boxShadow: '0 8px 20px -4px rgba(79, 70, 229, 0.55)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.18s ease',
          }}
        >
          <KeyboardArrowUp sx={{ fontSize: 20 }} />
        </Fab>
      </Tooltip>
    </Box>
  );
}
