'use client';

import { useState } from 'react';
import { Box } from '@mui/material';
import Navbar from '@/app/components/layout/Navbar';
import Hero from '@/app/components/sections/Hero';
import Features from '@/app/components/sections/Features';
import Footer from '@/app/components/sections/Footer';
import DemoModal from '@/app/components/ui/DemoModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDemo = () => setIsModalOpen(true);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#0F172A',
        color: '#E2E8F0',
        fontFamily: 'sans-serif',
        overflow: 'hidden',
      }}
    >
      <Navbar openDemo={openDemo} />

      <main>
        <Hero openDemo={openDemo} />
        <Features openDemo={openDemo} />
      </main>

      <Footer openDemo={openDemo} />

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Box>
  );
}