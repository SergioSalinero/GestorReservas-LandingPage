'use client';

import { Box, Typography } from '@mui/material';
import { SmartToy, ArrowRight } from '@mui/icons-material';

const HolographicPhone = () => (
  <Box
    sx={{
      position: 'relative',
      mx: 'auto',
      transform: 'rotate(-5deg)',
      transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
      zIndex: 20,
      '&:hover': {
        transform: 'rotate(0deg)',
      },
    }}
  >
    {/* Glow Background */}
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.5), rgba(168, 85, 247, 0.6))',
        borderRadius: '48px',
        filter: 'blur(32px)',
        opacity: 0.4,
        zIndex: -1,
      }}
    />

    {/* Phone Frame */}
    <Box
      sx={{
        position: 'relative',
        border: '10px solid #111827',
        //border: '10px solid rgba(255, 255, 255, 0.2)',
        background: '#000000',
        borderRadius: '48px',
        width: '300px',
        height: '550px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        ring: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      {/* Notch */}
      <Box
        sx={{
          position: 'relative',
          top: 0,
          left: 100,
          width: '30%',
          height: '32px',
          background: '#000000',
          zIndex: 30,
          borderBottomLeftRadius: '16px',
          borderBottomRightRadius: '16px',
        }}
      />

      {/* Header */}
      <Box
        sx={{
          background: 'rgba(30, 41, 59, 0.5)',
          backdropFilter: 'blur(12px)',
          height: '80px',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          px: 2,
          pt: 2,
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          position: 'absolute',
          top: 0,
          zIndex: 20,
        }}
      >
        <Box
          sx={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            boxShadow: '0 8px 16px rgba(6, 182, 212, 0.3)',
          }}
        >
          <SmartToy fontSize="small" />
        </Box>
        <Box sx={{ ml: 1.5 }}>
          <Typography
            sx={{
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: 'bold',
              letterSpacing: '0.05em',
            }}
          >
            ReservIA AI
          </Typography>
          <Box
            sx={{
              color: '#06B6D4',
              fontSize: '0.625rem',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <Box
              sx={{
                width: '6px',
                height: '6px',
                background: '#06B6D4',
                borderRadius: '50%',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            Online
          </Box>
        </Box>
      </Box>

      {/* Chat Content */}
      <Box
        sx={{
          p: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          background: '#0F172A',
          height: '100%',
          pt: 20,
          fontSize: '0.75rem',
          fontFamily: 'monospace',
          overflow: 'hidden',
        }}
      >
        {/* User Message */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#CBD5E1',
              p: 2,
              borderRadius: '16px',
              borderTopLeftRadius: 0,
              maxWidth: '85%',
              fontSize: '0.75rem',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          >
            Hola, ¿tenéis hueco para un corte mañana?
          </Box>
        </Box>

        {/* AI Messages */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
          <Box
            sx={{
              background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
              color: 'white',
              p: 2,
              borderRadius: '16px',
              borderTopRightRadius: 0,
              maxWidth: '90%',
              fontSize: '0.75rem',
              boxShadow: '0 8px 16px rgba(6, 182, 212, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            ¡Hola! 👋 Soy el asistente de ReservIA.
          </Box>
          <Box
            sx={{
              background: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
              color: 'white',
              p: 2,
              borderRadius: '16px',
              borderTopRightRadius: 0,
              maxWidth: '90%',
              fontSize: '0.75rem',
              boxShadow: '0 8px 16px rgba(6, 182, 212, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            Mañana a las 17:30 está libre. ¿Te lo reservo? 🚀
          </Box>
          <Typography
            sx={{
              fontSize: '0.625rem',
              color: '#64748B',
              mb: 1,
            }}
          >
            Justo ahora
          </Typography>
        </Box>

        {/* User Typing */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#CBD5E1',
              p: 2,
              borderRadius: '16px',
              borderTopLeftRadius: 0,
              maxWidth: '85%',
              fontSize: '0.75rem',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          >
            Sí, por favor.
          </Box>
        </Box>

        {/* Input Bar */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 8,
            left: 4,
            right: 4,
            height: '48px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            px: 2,
            justifyContent: 'space-between',
          }}
        >
          <Box
            sx={{
              width: '80px',
              height: '8px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '4px',
            }}
          />
          <Box
            sx={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(6, 182, 212, 0.)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#06B6D4',
            }}
          >
            <ArrowRight fontSize="small" />
          </Box>
        </Box>
      </Box>
    </Box>
  </Box>
);

export default HolographicPhone;