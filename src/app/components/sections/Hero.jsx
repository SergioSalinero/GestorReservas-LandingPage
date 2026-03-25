'use client';

import { Box, Button, Container, Typography, Stack } from '@mui/material';
import { TrendingUp, ArrowRight } from '@mui/icons-material';
import Section from '../ui/Section';
import HolographicPhone from '../ui/HolographicPhone';

const Hero = ({ openDemo }) => {
  return (
    <Box
      sx={{
        position: 'relative',
        pt: { xs: 5, lg: 7 },
        pb: { xs: 10, lg: 16 },
        overflow: 'hidden',
      }}
    >
      <Section>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: 8,
            alignItems: 'center',
          }}
        >
          {/* Left Content */}
          <Box sx={{ position: 'relative', zIndex: 10 }}>
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.5,
                borderRadius: '20px',
                border: '1px solid rgba(6, 182, 212, 0.5)',
                background: 'rgba(6, 182, 212, 0.1)',
                color: '#A5F3FC',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                mb: 3,
                boxShadow: '0 0 15px -5px rgba(34, 211, 238, 0.4)',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '8px',
                  height: '8px',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: '#06B6D4',
                    animation: 'pulse 2s infinite',
                    opacity: 0.75,
                  }}
                />
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: '#0891B2',
                  }}
                />
              </Box>
              IA Generativa v2.0 Live
            </Box>

            {/* Heading */}
            <Typography
              variant="h1"
              sx={{
                mb: 4,
                color: 'white',
                fontSize: { xs: '2.5rem', sm: '3rem', lg: '4rem' },
              }}
            >
              Tu negocio <br />
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(to right, #06B6D4, #3B82F6, #A855F7)',
                  backgroundSize: '200% 200%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-x 3s ease infinite',
                }}
              >
                SIEMPRE
              </Box>
              <br />
              abierto.
            </Typography>

            {/* Description */}
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.125rem',
                color: '#CBD5E1',
                mb: 5,
                maxWidth: '32rem',
                lineHeight: 1.8,
                borderLeft: '2px solid rgba(255, 255, 255, 0.1)',
                pl: 3,
              }}
            >
              El primer asistente que no parece un robot. Gestiona citas por WhatsApp y teléfono 24/7. Deja de perder dinero mientras duermes.
            </Typography>

            {/* Buttons */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
            >
              <Button
                variant="contained"
                onClick={openDemo}
                sx={{
                  background: 'linear-gradient(to right, #06B6D4, #3B82F6)',
                  color: 'white',
                  fontSize: '1rem',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  boxShadow: '0 0 20px -5px rgba(6, 182, 212, 0.5)',
                  '&:hover': {
                    boxShadow: '0 0 30px -5px rgba(6, 182, 212, 0.8)',
                  },
                }}
              >
                Prueba la IA ahora
              </Button>
              <Button
                variant="outlined"
                onClick={() =>
                  document
                    .getElementById('como-funciona')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.05)',
                  },
                }}
              >
                Explorar Sistema
              </Button>
            </Stack>
          </Box>

          {/* Right Content - Phone */}
          <Box
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'center', lg: 'flex-end' },
            }}
          >
            {/* Background Gradient */}
            <Box
              sx={{
                position: 'absolute',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2), rgba(168, 85, 247, 0.2))',
                borderRadius: '50%',
                filter: 'blur(80px)',
                animation: 'pulse-slow 8s ease-in-out infinite',
              }}
            />

            {/* Phone */}
            <HolographicPhone />

            {/* Floating Cards */}
            <Box
              sx={{
                position: 'absolute',
                left: -12,
                bottom: 20,
                background: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(16px)',
                p: 2,
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                display: { xs: 'none', md: 'block' },
                zIndex: 5,
                animation: 'float 3s ease-in-out infinite',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    background: 'rgba(34, 197, 94, 0.2)',
                    p: 1,
                    borderRadius: '8px',
                    color: '#22C55E',
                  }}
                >
                  <TrendingUp fontSize="small" />
                </Box>
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ color: '#94A3B8', display: 'block', fontWeight: 'bold' }}
                  >
                    Citas Hoy
                  </Typography>
                  <Typography sx={{ color: 'white', fontWeight: 'bold' }}>
                    +24%
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                position: 'absolute',
                right: -8,
                top: 20,
                background: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(16px)',
                p: 2,
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                display: { xs: 'none', md: 'block' },
                zIndex: 5,
                animation: 'float-delayed 3s ease-in-out infinite',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#6366F1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                  }}
                >
                  AI
                </Box>
                <Typography sx={{ color: '#E2E8F0', fontSize: '0.875rem' }}>
                  "Reserva confirmada"
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Section>
    </Box>
  );
};

export default Hero;