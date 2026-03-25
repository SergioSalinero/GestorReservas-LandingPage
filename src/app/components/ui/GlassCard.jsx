'use client';

import { Paper } from '@mui/material';

const GlassCard = ({ children, className = '', onClick, sx = {} }) => (
  <Paper
    onClick={onClick}
    role={onClick ? 'button' : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={
      onClick
        ? (e) => {
            if (e.key === 'Enter' || e.key === ' ') onClick(e);
          }
        : undefined
    }
    sx={{
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '16px',
      p: 2,
      transition: 'all 0.3s ease',
      '&:hover': {
        borderColor: 'rgba(255, 255, 255, 0.2)',
        boxShadow: '0 0 30px -5px rgba(255, 255, 255, 0.1)',
      },
      ...(onClick ? { cursor: 'pointer', '&:active': { transform: 'scale(0.95)' } } : {}),
      ...sx,
    }}
  >
    {children}
  </Paper>
);

export default GlassCard;