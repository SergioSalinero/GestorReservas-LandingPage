'use client';

import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon, Message as MessageIcon } from '@mui/icons-material';

const Navbar = ({ openDemo }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Cómo funciona', 'Beneficios', 'Sectores'];

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: scrolled
            ? 'rgba(15, 23, 42, 0.8)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
          transition: 'all 0.5s ease',
          boxShadow: 'none',
          py: scrolled ? 1 : 1.5,
        }}
      >
        <Toolbar
          sx={{
            maxWidth: '1280px',
            width: '100%',
            mx: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: 'white',
              cursor: 'pointer',
              '&:hover': { color: '#06B6D4' },
            }}
            onClick={() => window.scrollTo(0, 0)}
          >
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  background: 'rgba(6, 182, 212, 0.4)',
                  filter: 'blur(12px)',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                }}
              />
              <MessageIcon sx={{ fontSize: '28px', color: '#06B6D4', position: 'relative' }} />
            </Box>
            <span className="tracking-tight">ReservIA</span>
          </Box>

          {/* Desktop Menu */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              {menuItems.map((item) => (
                <Button
                  key={item}
                  component="a"
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  sx={{
                    color: '#CBD5E1',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -4,
                      left: 0,
                      width: 0,
                      height: '2px',
                      backgroundColor: '#06B6D4',
                      transition: 'width 0.3s ease',
                    },
                    '&:hover::after': {
                      width: '100%',
                    },
                    '&:hover': {
                      color: 'white',
                    },
                  }}
                >
                  {item}
                </Button>
              ))}
              <Button
                variant="contained"
                onClick={openDemo}
                sx={{
                  background: 'linear-gradient(to right, #06B6D4, #3B82F6)',
                  color: 'white',
                  textTransform: 'none',
                  borderRadius: '20px',
                  px: 3,
                  py: 1,
                  fontSize: '0.875rem',
                  boxShadow: '0 0 20px -5px rgba(6, 182, 212, 0.5)',
                  '&:hover': {
                    boxShadow: '0 0 30px -5px rgba(6, 182, 212, 0.8)',
                    filter: 'brightness(1.1)',
                  },
                }}
              >
                Solicitar Acceso
              </Button>
            </Box>
          )}

          {/* Mobile Menu Toggle */}
          {isMobile && (
            <IconButton
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              sx={{ color: 'white' }}
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="top"
        open={isMenuOpen && isMobile}
        onClose={() => setIsMenuOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            background: '#0F172A',
            mt: 8,
            pt: 3,
          },
        }}
      >
        <List sx={{ width: '100%', px: 2 }}>
          {menuItems.map((item) => (
            <ListItem
              key={item}
              component="a"
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              onClick={() => setIsMenuOpen(false)}
              sx={{
                color: '#CBD5E1',
                '&:hover': { color: '#06B6D4' },
              }}
            >
              <ListItemText primary={item} />
            </ListItem>
          ))}
          <ListItem sx={{ pt: 2 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => {
                openDemo();
                setIsMenuOpen(false);
              }}
              sx={{
                background: 'linear-gradient(to right, #06B6D4, #3B82F6)',
                color: 'white',
              }}
            >
              Solicitar Demo
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;