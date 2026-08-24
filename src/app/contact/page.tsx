'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  TextField,
  Card,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  RocketLaunch,
  CheckCircle,
  Email,
  LocationOn,
  CalendarMonth,
  Shield,
  Phone,
  WhatsApp,
} from '@mui/icons-material';
import confetti from 'canvas-confetti';
import { useToast } from '@/context/ToastContext';
import ProjectKickoffIllustration from '@/components/shared/ProjectKickoffIllustration';

const serviceOptions = [
  'Full-Stack Web App',
  'AI Agent & LLM Automation',
  'Bespoke Design System',
  'Growth & Performance SEO',
];

const budgetOptions = [
  '$10k – $25k',
  '$25k – $50k',
  '$50k – $100k',
  '$100k+',
];

function ContactContent() {
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  const [budget, setBudget] = React.useState<string>('$25k – $50k');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [timeline, setTimeline] = React.useState('2-4-weeks');
  const [description, setDescription] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);
  const [bookingModalOpen, setBookingModalOpen] = React.useState(false);
  const [bookingName, setBookingName] = React.useState('');
  const [bookingEmail, setBookingEmail] = React.useState('');

  React.useEffect(() => {
    const servicesParam = searchParams.get('services');
    if (servicesParam) {
      const ids = servicesParam.split(',');
      const matched = ids.map((id) => {
        if (id === 'web') return 'Full-Stack Web App';
        if (id === 'ai') return 'AI Agent & LLM Automation';
        if (id === 'design') return 'Bespoke Design System';
        if (id === 'growth') return 'Growth & Performance SEO';
        return '';
      }).filter(Boolean);
      setSelectedServices(matched);
    }
  }, [searchParams]);

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      showToast('Please provide your name and email address.', 'error');
      return;
    }

    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });
    showToast('Project brief received! Our Lead Partner will contact you within 24 hours.', 'success');
  };

  const handleBookingSubmit = () => {
    if (!bookingName || !bookingEmail) {
      showToast('Please provide your name and email.', 'error');
      return;
    }
    setBookingModalOpen(false);
    showToast('Consultation booked! A Google Meet invite has been sent.', 'success');
    setBookingName('');
    setBookingEmail('');
  };

  return (
    <Box sx={{ py: { xs: 5, md: 8 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 4, md: 6 } }}>
          <Chip
            label="START AN ENGAGEMENT"
            size="small"
            color="primary"
            sx={{ fontWeight: 700, mb: 1.5, height: 24, fontSize: '0.7rem' }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 1,
            }}
          >
            Let’s Build Something <span className="gradient-text">Exceptional</span>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
            Tell us about your project requirements or book an instant 30-minute technical review.
          </Typography>
        </Box>

        <Grid container spacing={3.5}>
          {/* Left Column: Direct Info & Booking Trigger */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {/* Kickoff Visual Card */}
              <Box
                sx={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  bgcolor: 'rgba(79, 70, 229, 0.04)',
                  border: '1px solid #e8edf4',
                  boxShadow: '0 4px 16px -4px rgba(79, 70, 229, 0.08)',
                  p: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ProjectKickoffIllustration height={200} />
              </Box>

              <Card sx={{ p: 2.5, borderRadius: '14px', border: '1px solid #e8edf4', boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.05)' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
                  Direct Studio Contact
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block', lineHeight: 1.5 }}>
                  Reach out directly to our engineering partners for urgent RFPs or custom scopes.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <Phone color="primary" sx={{ fontSize: 18 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                        Direct Call &amp; WhatsApp
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <a href="tel:+923289651998" style={{ textDecoration: 'none', color: '#0f172a' }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', '&:hover': { color: '#4f46e5' } }}>
                            +92 328 9651998
                          </Typography>
                        </a>
                        <a
                          href="https://wa.me/923289651998?text=Hi%20CodexArt%20team,%20I'd%20like%20to%20discuss%20a%20project."
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ textDecoration: 'none' }}
                        >
                          <Chip
                            icon={<WhatsApp sx={{ fontSize: '13px !important', color: '#10b981 !important' }} />}
                            label="WhatsApp"
                            size="small"
                            sx={{ height: 20, fontSize: '0.62rem', fontWeight: 800, bgcolor: 'rgba(16,185,129,0.1)', color: '#065f46', cursor: 'pointer' }}
                          />
                        </a>
                      </Box>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <Email color="primary" sx={{ fontSize: 18 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                        Inquiries &amp; RFPs
                      </Typography>
                      <a href="mailto:partners@codexart.studio" style={{ textDecoration: 'none', color: '#0f172a' }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', '&:hover': { color: '#4f46e5' } }}>
                          partners@codexart.studio
                        </Typography>
                      </a>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <LocationOn color="primary" sx={{ fontSize: 18 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                        Studio Hubs
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                        San Francisco, CA &amp; London, UK
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                    Prefer an immediate discussion?
                  </Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    size="small"
                    startIcon={<CalendarMonth />}
                    onClick={() => setBookingModalOpen(true)}
                    sx={{ py: 1, fontWeight: 700, borderRadius: 2, fontSize: '0.8rem', textTransform: 'none' }}
                  >
                    Schedule 30-Min Call
                  </Button>
                </Box>
              </Card>

              {/* Guarantees Box */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: '14px',
                  bgcolor: 'rgba(79, 70, 229, 0.04)',
                  border: '1px solid rgba(79, 70, 229, 0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.25,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Shield sx={{ color: 'primary.main', fontSize: 18 }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Partner Guarantees
                  </Typography>
                </Box>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                  <li className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle sx={{ fontSize: 13, color: 'success.main' }} />
                    <span>Mutual Non-Disclosure Agreement</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle sx={{ fontSize: 13, color: 'success.main' }} />
                    <span>24-Hour Scoping Turnaround</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle sx={{ fontSize: 13, color: 'success.main' }} />
                    <span>100% IP &amp; Source Code Transfer</span>
                  </li>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Right Column: Clean Project Planner Form */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: '14px',
                bgcolor: '#ffffff',
                border: '1px solid #e8edf4',
                boxShadow: '0 8px 24px -4px rgba(15, 23, 42, 0.06)',
              }}
            >
              {submitted ? (
                <Box sx={{ textAlign: 'center', py: 5 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      bgcolor: 'rgba(16, 185, 129, 0.12)',
                      color: '#10b981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 800 }}>
                    Project Brief Received
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 440, mx: 'auto', mb: 3 }}>
                    Thank you, <strong>{name}</strong>. Our Lead Architecture Partner has received your specifications
                    and will contact you within 24 hours.
                  </Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    onClick={() => setSubmitted(false)}
                    sx={{ fontWeight: 700, borderRadius: 2 }}
                  >
                    Submit Another Brief
                  </Button>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  {/* Scope Selection */}
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block', mb: 1, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      1. Services Needed:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {serviceOptions.map((opt) => {
                        const isSelected = selectedServices.includes(opt);
                        return (
                          <Chip
                            key={opt}
                            label={opt}
                            clickable
                            onClick={() => toggleService(opt)}
                            color={isSelected ? 'primary' : 'default'}
                            variant={isSelected ? 'filled' : 'outlined'}
                            sx={{
                              fontWeight: isSelected ? 700 : 500,
                              fontSize: '0.75rem',
                              height: 28,
                              borderRadius: 1.5,
                              transition: 'all 0.15s ease',
                            }}
                          />
                        );
                      })}
                    </Box>
                  </Box>

                  {/* Budget Selector */}
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block', mb: 1, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      2. Estimated Investment:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {budgetOptions.map((b) => {
                        const isSelected = budget === b;
                        return (
                          <Chip
                            key={b}
                            label={b}
                            clickable
                            onClick={() => setBudget(b)}
                            color={isSelected ? 'primary' : 'default'}
                            variant={isSelected ? 'filled' : 'outlined'}
                            sx={{
                              fontWeight: isSelected ? 700 : 500,
                              fontSize: '0.75rem',
                              height: 28,
                              borderRadius: 1.5,
                            }}
                          />
                        );
                      })}
                    </Box>
                  </Box>

                  <Divider sx={{ my: 0.5 }} />

                  {/* Contact Fields */}
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Your Full Name"
                        size="small"
                        required
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Work Email Address"
                        type="email"
                        size="small"
                        required
                        fullWidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Company / Project Name"
                        size="small"
                        fullWidth
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Desired Start Timeline"
                        select
                        size="small"
                        fullWidth
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        slotProps={{ select: { native: true } }}
                      >
                        <option value="immediate">Immediate (Next 7 Days)</option>
                        <option value="2-4-weeks">Within 2–4 Weeks</option>
                        <option value="next-quarter">Next Quarter</option>
                      </TextField>
                    </Grid>
                    <Grid size={12}>
                      <TextField
                        label="Project Overview & Technical Goals"
                        size="small"
                        multiline
                        rows={3}
                        fullWidth
                        placeholder="Briefly describe what you are looking to build, technical requirements, or current bottlenecks..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </Grid>
                  </Grid>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="medium"
                    startIcon={<RocketLaunch />}
                    sx={{
                      py: 1.25,
                      fontWeight: 700,
                      borderRadius: 2,
                      fontSize: '0.9rem',
                      textTransform: 'none',
                    }}
                  >
                    Submit Project Brief for Review
                  </Button>
                </Box>
              )}
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Booking Dialog */}
      <Dialog
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: { sx: { borderRadius: 2.5, p: 1 } },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, fontSize: '1.1rem', pb: 1 }}>
          Schedule 30-Min Architectural Review
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '10px !important' }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
            Book a direct video consultation with a senior CodexArt engineering partner to discuss architecture, timeline, and budget.
          </Typography>
          <TextField
            label="Your Name"
            size="small"
            required
            fullWidth
            value={bookingName}
            onChange={(e) => setBookingName(e.target.value)}
          />
          <TextField
            label="Work Email"
            type="email"
            size="small"
            required
            fullWidth
            value={bookingEmail}
            onChange={(e) => setBookingEmail(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setBookingModalOpen(false)} sx={{ fontWeight: 600, color: 'text.secondary', textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleBookingSubmit}
            sx={{ fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
          >
            Confirm Consultation
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default function ContactPage() {
  return (
    <React.Suspense fallback={<Box sx={{ py: 8, textAlign: 'center' }}>Loading Contact Form...</Box>}>
      <ContactContent />
    </React.Suspense>
  );
}
