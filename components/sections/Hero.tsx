'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ParticleBackground } from '@/components/animations/ParticleBackground';
import { Button } from '@/components/ui/Button';
import { CountUp } from '@/components/animations/CountUp';
import { fadeInUp, scaleIn, fadeIn } from '@/lib/animations';

export function Hero() {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const openDemoVideo = () => {
    // This would open a modal with the demo video
    console.log('Open demo video');
  };
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-dark">
      {/* Three.js Background */}
      <ParticleBackground />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-dark/50 to-bg-dark pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight"
        >
          Your Imagination is Your Weapon
        </motion.h1>
        
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Create unique characters and skills from pure imagination. 
          Battle in AI-powered text narratives. Own everything as NFTs on Solana.
        </motion.p>
        
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Button variant="primary" size="lg" onClick={scrollToWaitlist}>
            Join the Waitlist
          </Button>
          <Button variant="secondary" size="lg" onClick={openDemoVideo}>
            Watch How It Works
          </Button>
        </motion.div>
        
        {/* Stats */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          <div className="stat-card">
            <CountUp end={10000} suffix="+" duration={2} className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent block" />
            <p className="text-text-muted mt-2 text-sm md:text-base">Beta Signups</p>
          </div>
          <div className="stat-card">
            <CountUp end={500000} duration={2.5} className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent block" />
            <p className="text-text-muted mt-2 text-sm md:text-base">Imagined Skills</p>
          </div>
          <div className="stat-card">
            <span className="text-2xl md:text-3xl font-bold text-accent-gold block">$BATTLE</span>
            <p className="text-text-muted mt-2 text-sm md:text-base">Token Coming Soon</p>
          </div>
          <div className="stat-card">
            <span className="text-2xl md:text-3xl font-bold text-primary-purple block">Solana</span>
            <p className="text-text-muted mt-2 text-sm md:text-base">Blockchain Powered</p>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <ChevronDown className="w-8 h-8 text-text-muted hover:text-primary-purple transition-colors" />
      </motion.div>
    </section>
  );
}

