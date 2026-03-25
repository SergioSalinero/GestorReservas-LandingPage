import './globals.css';
//import { ThemeProvider } from '@mui/material/styles';
//import CssBaseline from '@mui/material/CssBaseline';
//import { theme } from '@/lib/theme';

export const metadata = {
  title: 'ReservIA - AI Booking Assistant',
  description: 'Tu negocio siempre abierto con IA generativa',
};

import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        {/*<ThemeProvider theme={theme}>*/}
          {/*<CssBaseline />*/}
          {children}
        {/*</ThemeProvider>*/}
      </body>
    </html>
  );
}