'use client';

import { Box } from '@mui/material';

const Section = ({ children, className = '', id = '', sx = {} }) => (
  <Box
    id={id}
    component="section"
    sx={{
      position: 'relative',
      py: 6,
      px: 2,
      maxWidth: '1280px',
      mx: 'auto',
      zIndex: 10,
      ...sx,
    }}
  >
    {children}
  </Box>
);

export default Section;