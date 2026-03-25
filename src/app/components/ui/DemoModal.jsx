'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  Stack,
  Typography,
} from '@mui/material';
import { Close as CloseIcon, Zap } from '@mui/icons-material';

const DemoModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Solicitud enviada (Simulación)');
    onClose();
    setFormData({ businessName: '', email: '', phone: '' });
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx:{
          background: 'rgba(30, 41, 59, 0.9)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
        },
      }}
      BackdropProps={{
        sx: {
          background: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(8px)',
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Button
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            color: '#94A3B8',
            minWidth: 'auto',
            '&:hover': { color: 'white' },
          }}
        >
          <CloseIcon />
        </Button>

        <DialogTitle
          sx={{
            textAlign: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.75rem',
            pt: 4,
          }}
        >
          Únete al Futuro
        </DialogTitle>

        <DialogContent sx={{ pt: 1 }}>
          <Typography
            sx={{
              textAlign: 'center',
              color: '#94A3B8',
              mb: 3,
            }}
          >
            Déjanos tus datos y te mostraremos la magia.
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                name="businessName"
                placeholder="Nombre del Negocio"
                value={formData.businessName}
                onChange={handleChange}
                required
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#06B6D4',
                    },
                  },
                  '& .MuiOutlinedInput-input::placeholder': {
                    color: '#64748B',
                    opacity: 1,
                  },
                }}
              />

              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Tu Email"
                value={formData.email}
                onChange={handleChange}
                required
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#06B6D4',
                    },
                  },
                  '& .MuiOutlinedInput-input::placeholder': {
                    color: '#64748B',
                    opacity: 1,
                  },
                }}
              />

              <TextField
                fullWidth
                name="phone"
                placeholder="Teléfono"
                value={formData.phone}
                onChange={handleChange}
                required
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#06B6D4',
                    },
                  },
                  '& .MuiOutlinedInput-input::placeholder': {
                    color: '#64748B',
                    opacity: 1,
                  },
                }}
              />

              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  background: 'linear-gradient(to right, #06B6D4, #3B82F6)',
                  color: 'white',
                  mt: 2,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': {
                    filter: 'brightness(1.1)',
                  },
                }}
              >
                Lanzar Demo <Zap sx={{ ml: 1, fontSize: '18px' }} />
              </Button>
            </Stack>
          </form>
        </DialogContent>
      </Box>
    </Dialog>
  );
};

export default DemoModal;