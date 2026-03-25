'use client';

import { Box, Container, Typography, Grid, Paper, Stack } from '@mui/material';
import {
  Message,
  CheckCircle,
  Smartphone,
  TrendingUp,
  Dashboard,
  Utensils,
  Hotel,
  Mic,
  PhoneMissed,
  Security,
  SmartToy,
} from '@mui/icons-material';
import Section from '../ui/Section';
import GlassCard from '../ui/GlassCard';
import Clock from '@mui/icons-material/MoreTime';
import Cut from '@mui/icons-material/ContentCut';
import Calendar from '@mui/icons-material/CalendarToday';
 

const Features = ({ openDemo }) => {
  const problems = [
    {
      title: 'Llamadas perdidas',
      desc: 'El 60% de las llamadas a negocios locales se pierden por estar ocupado atendiendo.',
      icon: <PhoneMissed />,
      color: '#EF4444',
    },
    {
      title: 'No-Shows constantes',
      desc: 'La gente olvida sus citas. Sin recordatorios automáticos, tu agenda se llena de huecos.',
      icon: <Clock />,
      color: '#F97316',
    },
    {
      title: 'Interrupciones',
      desc: '¿Cortar el pelo o contestar el teléfono? No deberías tener que elegir.',
      icon: <Cut />,
      color: '#A855F7',
    },
  ];

  const sectors = ['Peluquerías', 'Clínicas', 'Restaurantes', 'Hoteles', 'Talleres', 'Gestorías'];

  const benefits = [
    {
      title: 'Abierto 24/7/365',
      desc: 'Mientras tú duermes, ReservIA sigue llenando tu agenda.',
      icon: <Clock />,
      color: '#06B6D4',
      colSpan: { xs: 1, md: 2 },
      rowSpan: { xs: 1, md: 2 },
      large: true,
    },
    {
      title: 'Cero Errores',
      desc: 'Se acabaron las dobles reservas o los números mal apuntados.',
      icon: <Security />,
      color: '#A855F7',
      large: false,
    },
    {
      title: 'Más Ingresos',
      desc: 'Reduce huecos vacíos en un 20%.',
      icon: <TrendingUp />,
      color: '#22C55E',
      large: false,
    },
    {
      title: 'Todo en 1 App',
      desc: 'Control total desde tu móvil.',
      icon: <Dashboard />,
      color: '#F97316',
      large: false,
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Cliente Contacta',
      desc: 'Tu cliente escribe por WhatsApp o llama a tu fijo.',
      icon: <Message fontSize='50px'/>,
      iconColor: '#06B6D4',
    },
    {
      number: '02',
      title: 'ReservIA Negocia',
      desc: 'Nuestra IA entiende lenguaje natural y consulta tu calendario.',
      icon: <SmartToy fontSize='50px'/>,
      iconColor: '#A855F7',
    },
    {
      number: '03',
      title: 'Agenda Cerrada',
      desc: 'Cita agendada y sincronizada con Google Calendar al instante.',
      icon: <Calendar fontSize='50px'/>,
      iconColor: '#22C55E',
    },
  ];

  return (
    <>
      {/* Marquee */}
      <Box
        sx={{
          width: '100%',
          background: 'rgba(100, 116, 139, 0.3)',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          py: 2,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 4,
            animation: 'marquee 10s linear infinite',
            whiteSpace: 'nowrap',
            color: '#64748B',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            opacity: 0.5,
          }}
        >
          {sectors.concat(sectors).map((sector, i) => (
            <span key={i}>
              {sector}
              {i < sectors.length * 2 - 1 && ' •'}{' '}
            </span>
          ))}
        </Box>
      </Box>

      {/* Problemas Section */}
      <Section sx={{ py: 16 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 8 }}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: 128 }, height: 'fit-content' }}>
            <Typography variant="h2" sx={{ color: 'white', mb: 3, fontSize: { xs: '2rem', md: '2.25rem' } }}>
              El caos de la era analógica.
            </Typography>
            <Typography sx={{ color: '#CBD5E1', fontSize: '1.125rem' }}>
              Si tu teléfono suena y no lo coges, estás perdiendo dinero. Así de simple.
            </Typography>
          </Box>

          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {problems.map((problem, i) => (
              <GlassCard
                key={i}
                onClick={openDemo}
                sx={{
                  display: 'flex',
                  gap: 1.5,
                  alignItems: 'flex-start',
                  p: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: `${problem.color}80`,
                  },
                }}
              >
                <Box
                  sx={{
                    background: 'rgba(30, 41, 59, 0.6)',
                    p: 1,
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: problem.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'transform 0.3s ease',
                    '&:hover': { transform: 'scale(1.1)' },
                  }}
                >
                  {problem.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'white', mb: 0.5 }}>
                    {problem.title}
                  </Typography>
                  <Typography sx={{ color: '#94A3B8', fontSize: '0.95rem' }}>
                    {problem.desc}
                  </Typography>
                </Box>
              </GlassCard>
            ))}
          </Box>
        </Box>
      </Section>

      {/* How it Works */}
      <Box
        id="como-funciona"
        sx={{
          position: 'relative',
          //py: 5,
          background: 'linear-gradient(to bottom, transparent, rgba(30, 41, 59, 0.5), transparent)',
        }}
      >
        <Section>
          <Box sx={{ textAlign: 'center', mb: 12 }}>
            <Typography
              sx={{
                color: '#06B6D4',
                fontFamily: 'monospace',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                mb: 2,
                fontWeight: 'bold',
              }}
            >
              Workflow Automatizado
            </Typography>
            <Typography variant="h2" sx={{ color: 'white' }}>
              Magia en 3 pasos
            </Typography>
          </Box>

          <Stack spacing={12}>
            {steps.map((step, i) => (
              <Box
                key={i}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr' },
                  gap: 6,
                  alignItems: 'center',
                  flexDirection: i % 2 === 1 ? 'row-reverse' : 'row',
                  fontSize: '50px',
                }}
              >
                {i % 2 === 1 && (
                  <Box sx={{ order: { xs: 'unset', md: 2 } }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: { xs: 'center', md: 'flex-start' },
                      }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          width: '100%',
                          maxWidth: '320px',
                          aspectRatio: '1',
                          background: `radial-gradient(circle, ${step.iconColor}33, transparent)`,
                          borderRadius: '50%',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          animation: 'pulse-slow 6s ease-in-out infinite',
                        }}
                      >
                        <Box sx={{ fontSize: '80px', color: step.iconColor, opacity: 0.8 }}>
                          {step.icon}
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}

                <Box sx={{ order: { xs: 'unset', md: i % 2 === 1 ? 1 : 2 } }}>
                  <Typography
                    sx={{
                      fontSize: '5rem',
                      fontWeight: 900,
                      color: 'rgba(255, 255, 255, 0.2)',
                      position: 'relative',
                      mb: 1,
                    }}
                  >
                    {step.number}
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      color: 'white',
                      mb: 2,
                      fontSize: { xs: '1.875rem', md: '2rem' },
                    }}
                  >
                    {step.title}
                  </Typography>
                  <Typography sx={{ color: '#94A3B8', fontSize: '1.125rem', maxWidth: '28rem' }}>
                    {step.desc}
                  </Typography>
                </Box>

                {i % 2 === 0 && (
                  <Box sx={{ order: { xs: 'unset', md: 2 } }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: { xs: 'center', md: 'flex-end' },
                      }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          width: '100%',
                          maxWidth: '320px',
                          aspectRatio: '1',
                          background: `radial-gradient(circle, ${step.iconColor}33, transparent)`,
                          borderRadius: '50%',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          animation: 'pulse-slow 6s ease-in-out infinite',
                        }}
                      >
                        <Box sx={{ fontSize: '80px', color: step.iconColor, opacity: 0.8 }}>
                          {step.icon}
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>
            ))}
          </Stack>
        </Section>
      </Box>

      {/* Benefits Bento Grid */}
      <Section id="beneficios">
        <Typography variant="h2" sx={{ color: 'white', textAlign: 'center', mb: 8 }}>
          Superpoderes para tu Local
        </Typography>

        <Grid container spacing={1} sx={{ minHeight: { xs: 'auto', md: '600px' } }}>
          {benefits.map((benefit, i) => (
            <Grid
              item
              xs={12}
              md={benefit.large ? 4 : 4}
              key={i}
              sx={{
                display: 'grid',
              }}
            >
              <GlassCard
                onClick={openDemo}
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.6))',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '256px',
                    height: '256px',
                    background: `${benefit.color}20`,
                    borderRadius: '50%',
                    filter: 'blur(80px)',
                  },
                }}
              >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  <Box
                    sx={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      width: 'fit-content',
                      p: 1.5,
                      borderRadius: '8px',
                      mb: 2,
                      color: benefit.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {benefit.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', mb: 1 }}
                  >
                    {benefit.title}
                  </Typography>
                  <Typography sx={{ color: '#94A3B8', fontSize: '0.95rem' }}>
                    {benefit.desc}
                  </Typography>
                </Box>

                {benefit.large && (
                  <Box
                    sx={{
                      mt: 4,
                      background: 'rgba(30, 41, 59, 0.3)',
                      borderRadius: '8px',
                      p: 2,
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.875rem',
                        color: '#CBD5E1',
                        mb: 1,
                      }}
                    >
                      <span>Reservas fuera de horario</span>
                      <span sx={{ color: '#06B6D4', fontWeight: 'bold' }}>34%</span>
                    </Box>
                    <Box
                      sx={{
                        width: '100%',
                        height: '8px',
                        background: 'rgba(30, 41, 59, 0.8)',
                        borderRadius: '4px',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          width: '34%',
                          height: '100%',
                          background: 'linear-gradient(to right, #06B6D4, #3B82F6)',
                        }}
                      />
                    </Box>
                  </Box>
                )}
              </GlassCard>
            </Grid>
          ))}
        </Grid>
      </Section>

      {/* Voice Section */}
      <Box
        sx={{
          py: 16,
          background: '#000000',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Section sx={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <Box
            sx={{
              display: 'inline-block',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              px: 3,
              py: 1,
              borderRadius: '20px',
              color: 'white',
              fontFamily: 'monospace',
              fontSize: '0.875rem',
              mb: 4,
              animation: 'pulse 2s ease-in-out infinite',
            }}
          >
            🔴 REC: Voice AI Activated
          </Box>
          <Typography
            variant="h1"
            sx={{
              color: 'white',
              mb: 4,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            TU NEGOCIO AHORA <br />
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(to right, #D946EF, #EC4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              HABLA
            </Box>
          </Typography>
          <Typography
            sx={{
              fontSize: '1.25rem',
              color: '#94A3B8',
              maxWidth: '48rem',
              mx: 'auto',
              mb: 6,
            }}
          >
            ReservIA Voice contesta llamadas con voz humana, entiende acentos y cierra citas por teléfono.
          </Typography>
        </Section>
      </Box>
    </>
  );
};

export default Features;