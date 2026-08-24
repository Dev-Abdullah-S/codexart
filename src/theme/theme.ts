import { createTheme, responsiveFontSizes, ThemeOptions } from '@mui/material/styles';

const getDesignTokens = (mode: 'light' | 'dark'): ThemeOptions => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          primary: {
            main: '#4f46e5',
            dark: '#3525cd',
            light: '#818cf8',
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#0f172a',
            light: '#334155',
            dark: '#020617',
            contrastText: '#ffffff',
          },
          background: {
            default: '#f8fafc',
            paper: '#ffffff',
          },
          text: {
            primary: '#0f172a',
            secondary: '#64748b',
          },
          divider: '#e2e8f0',
          success: {
            main: '#10b981',
          },
          error: {
            main: '#ef4444',
          },
        }
      : {
          primary: {
            main: '#6366f1',
            dark: '#4f46e5',
            light: '#a5b4fc',
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#38bdf8',
            light: '#7dd3fc',
            dark: '#0284c7',
            contrastText: '#0f172a',
          },
          background: {
            default: '#070b14',
            paper: '#0f172a',
          },
          text: {
            primary: '#f1f5f9',
            secondary: '#94a3b8',
          },
          divider: 'rgba(255, 255, 255, 0.08)',
        }),
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.03em',
    },
    h2: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.025em',
    },
    h3: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h4: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h5: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
    },
    h6: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
    },
    subtitle1: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 600,
      letterSpacing: '-0.005em',
    },
    subtitle2: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 600,
    },
    button: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
      textTransform: 'none',
      letterSpacing: '-0.01em',
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      lineHeight: 1.65,
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      lineHeight: 1.55,
    },
    caption: {
      fontFamily: '"Inter", sans-serif',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '9px 20px',
          fontWeight: 700,
          boxShadow: 'none',
          transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 6px 16px -3px rgba(79, 70, 229, 0.28)',
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
          '&.MuiButton-containedPrimary': {
            background: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #4338ca 0%, #312e81 100%)',
            },
          },
          '&.MuiButton-sizeLarge': {
            padding: '11px 24px',
            fontSize: '0.975rem',
          },
          '&.MuiButton-sizeSmall': {
            padding: '6px 14px',
            fontSize: '0.8rem',
          },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow:
            mode === 'light'
              ? '0 2px 12px -2px rgba(15, 23, 42, 0.06)'
              : '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
          border: mode === 'light' ? '1px solid #e8edf4' : '1px solid rgba(255, 255, 255, 0.07)',
          backgroundImage: 'none',
          transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          borderRadius: 6,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          letterSpacing: '0.01em',
        },
        sizeSmall: {
          fontSize: '0.7rem',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            fontSize: '0.9rem',
            transition: 'box-shadow 0.15s ease',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#818cf8',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#4f46e5',
              borderWidth: '1.5px',
            },
            '&.Mui-focused': {
              boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.12)',
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#4f46e5',
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#0f172a',
          color: '#f1f5f9',
          fontSize: '0.75rem',
          fontFamily: '"Inter", sans-serif',
          borderRadius: 6,
          padding: '6px 10px',
          boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.25)',
        },
        arrow: {
          color: '#0f172a',
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          '&:before': {
            display: 'none',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: mode === 'light' ? '#e8edf4' : 'rgba(255,255,255,0.07)',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontWeight: 600,
          textTransform: 'none',
          letterSpacing: '-0.01em',
        },
      },
    },
  },
});

export const getCustomTheme = (mode: 'light' | 'dark') => {
  return responsiveFontSizes(createTheme(getDesignTokens(mode)));
};
