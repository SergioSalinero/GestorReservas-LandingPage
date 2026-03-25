import React, { useState } from 'react';
import { NoiseBackground, AmbientGlow } from './components/ui/Backgrounds';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import Footer from './components/sections/Footer';
import DemoModal from './components/ui/DemoModal';

export default function ReservIADisruptive() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openDemo = () => setIsModalOpen(true);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
            <NoiseBackground />
            <AmbientGlow />

            <Navbar openDemo={openDemo} />

            <main>
                <Hero openDemo={openDemo} />
                <Features openDemo={openDemo} />
            </main>

            <Footer openDemo={openDemo} />

            <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
