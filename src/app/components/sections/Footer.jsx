'use client';

import { Box, Container, Typography, Button, Stack, Divider } from '@mui/material';
import { Email, Phone, LocationOn } from '@mui/icons-material';

const Footer = ({ openDemo }) => {
  return (
    <>
      <Section sx={{ py: 16 }}>
        <Container maxWidth="sm">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h2"
              sx={{
                color: 'white',
                mb: 4,
                fontSize: { xs: '2rem', md: '2.5rem' },
              }}
            >
              ¿Listo para el upgrade?
            </Typography>
            <Box
              sx={{
                background: 'linear-gradient(to right, rgba(15, 23, 42, 0.5), rgba(30, 41, 59, 0.5))',
                p: 0.5,
                borderRadius: '16px',
                display: 'inline-block',
                width: '100%',
                maxWidth: '32rem',
                boxShadow: '0 8px 32px rgba(6, 182, 212, 0.1)',
              }}
            >
              <Box
                sx={{
                  background: '#0F172A',
                  borderRadius: '12px',
                  p: 4,
                }}
              >
                <Typography sx={{ color: '#CBD5E1', mb: 4 }}>
                  Agenda una demo personalizada y te enseñamos cómo ReservIA puede cambiar tu negocio en 24 horas.
                </Typography>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={openDemo}
                  sx={{
                    background: 'linear-gradient(to right, #06B6D4, #3B82F6)',
                    color: 'white',
                    py: 2,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                  }}
                >
                  Quiero mi Demo
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Section>

      <Box
        component="footer"
        sx={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          background: '#0F172A',
          pt: 8,
          pb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' },
              gap: 6,
              mb: 8,
              fontSize: '0.875rem',
              color: '#64748B',
            }}
          >
            <Box sx={{ gridColumn: { md: 'span 2' } }}>
              <Typography
                sx={{
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.5rem',
                  mb: 2,
                }}
              >
                ReservIA
              </Typography>
              <Typography sx={{ maxWidth: '12rem', lineHeight: 1.6 }}>
                La plataforma de automatización definitiva para el sector servicios.
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ color: 'white', fontWeight: 'bold', mb: 2 }}>
                Legal
              </Typography>
              <Stack spacing={1}>
                <Typography
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { color: '#06B6D4' },
                  }}
                >
                  Privacidad
                </Typography>
                <Typography
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { color: '#06B6D4' },
                  }}
                >
                  Términos
                </Typography>
              </Stack>
            </Box>

            <Box>
              <Typography sx={{ color: 'white', fontWeight: 'bold', mb: 2 }}>
                Contacto
              </Typography>
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email fontSize="small" />
                  <Typography>hola@reservia.com</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone fontSize="small" />
                  <Typography>666 052 411</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOn fontSize="small" />
                  <Typography>Madrid, ES</Typography>
                </Box>
              </Stack>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.05)', my: 4 }} />

          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '0.75rem',
              color: '#475569',
            }}
          >
            © 2025 ReservIA. Built for the future.
          </Typography>
        </Container>
      </Box>
    </>
  );
};

const Section = ({ children, sx = {} }) => (
  <Box component="section" sx={{ maxWidth: '56rem', mx: 'auto', px: 2, ...sx }}>
    {children}
  </Box>
);

export default Footer;