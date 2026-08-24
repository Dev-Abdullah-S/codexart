'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  AutoAwesome,
  RocketLaunch,
} from '@mui/icons-material';

const navItems = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'AI Solutions', href: '/ai-solutions', badge: 'New' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 20,
  });

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(250, 251, 255, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid',
        borderBottomColor: scrolled ? '#e2e8f0' : 'rgba(226, 232, 240, 0.6)',
        boxShadow: scrolled ? '0 2px 12px -2px rgba(15, 23, 42, 0.06)' : 'none',
        transition: 'all 0.2s ease',
        zIndex: 1100,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 64, justifyContent: 'space-between' }}>
          {/* Brand Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: '0 4px 12px 0 rgba(79, 70, 229, 0.35)',
                transition: 'transform 0.2s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              <AutoAwesome sx={{ fontSize: 20 }} />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  letterSpacing: '-0.02em',
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                  lineHeight: 1.2,
                }}
              >
                CodexArt
                <Box
                  component="span"
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    bgcolor: '#10b981',
                    display: 'inline-block',
                  }}
                />
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#4f46e5',
                  lineHeight: 1,
                }}
              >
                Digital Studio
              </Typography>
            </Box>
          </Link>

          {/* Desktop Navigation Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                  <Button
                    sx={{
                      color: isActive ? '#4f46e5' : '#475569',
                      fontWeight: isActive ? 700 : 600,
                      fontSize: '0.9rem',
                      px: 2,
                      py: 0.75,
                      borderRadius: 2,
                      textTransform: 'none',
                      position: 'relative',
                      '&:hover': {
                        bgcolor: 'rgba(79, 70, 229, 0.06)',
                        color: '#4f46e5',
                      },
                      '&::after': isActive
                        ? {
                            content: '""',
                            position: 'absolute',
                            bottom: 4,
                            left: '25%',
                            width: '50%',
                            height: 2,
                            bgcolor: '#4f46e5',
                            borderRadius: 1,
                          }
                        : {},
                    }}
                  >
                    {item.label}
                    {item.badge && (
                      <Box
                        component="span"
                        sx={{
                          ml: 0.75,
                          px: 0.75,
                          py: 0.15,
                          fontSize: '0.625rem',
                          fontWeight: 800,
                          borderRadius: '999px',
                          bgcolor: '#4f46e5',
                          color: '#ffffff',
                          textTransform: 'uppercase',
                        }}
                      >
                        {item.badge}
                      </Box>
                    )}
                  </Button>
                </Link>
              );
            })}
          </Box>

          {/* Desktop CTA Action */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<RocketLaunch sx={{ fontSize: 16 }} />}
                sx={{
                  px: 2.25,
                  py: 0.9,
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  borderRadius: '8px',
                  textTransform: 'none',
                  boxShadow: '0 6px 16px -3px rgba(79, 70, 229, 0.35)',
                }}
              >
                Start a Project
              </Button>
            </Link>
          </Box>

          {/* Mobile Menu Toggle */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ color: '#0f172a' }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: '80%',
              maxWidth: 320,
              bgcolor: '#ffffff',
              p: 3,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0f172a' }}>
            CodexArt Menu
          </Typography>
          <IconButton onClick={handleDrawerToggle} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <ListItem key={item.href} disablePadding>
                <Link href={item.href} style={{ width: '100%', textDecoration: 'none' }} onClick={handleDrawerToggle}>
                  <ListItemButton
                    selected={isActive}
                    sx={{
                      borderRadius: 2,
                      py: 1.25,
                      '&.Mui-selected': {
                        bgcolor: '#4f46e5',
                        color: '#ffffff',
                        '&:hover': { bgcolor: '#4338ca' },
                      },
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      slotProps={{
                        primary: {
                          sx: { fontWeight: isActive ? 700 : 600, fontSize: '0.9rem' },
                        },
                      }}
                    />
                    {item.badge && (
                      <Box
                        sx={{
                          px: 0.75,
                          py: 0.15,
                          fontSize: '0.625rem',
                          fontWeight: 800,
                          borderRadius: '999px',
                          bgcolor: isActive ? '#ffffff' : '#4f46e5',
                          color: isActive ? '#4f46e5' : '#ffffff',
                        }}
                      >
                        {item.badge}
                      </Box>
                    )}
                  </ListItemButton>
                </Link>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: 'auto', pt: 3 }}>
          <Link href="/contact" style={{ textDecoration: 'none', width: '100%' }} onClick={handleDrawerToggle}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              startIcon={<RocketLaunch sx={{ fontSize: 16 }} />}
              sx={{ py: 1.2, fontWeight: 700, borderRadius: '8px', textTransform: 'none' }}
            >
              Start a Project
            </Button>
          </Link>
        </Box>
      </Drawer>
    </AppBar>
  );
}
