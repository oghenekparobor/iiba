'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, ShoppingCart, PieChart } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { fadeInUp } from '@/lib/animations';

export function Tokenomics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const earnWays = [
    'Win battles (5-15 per win)',
    'Daily quests (50-100 daily)',
    'Tournaments (500-5,000 prizes)',
    'Achievements (up to 3,000)',
    'Creator royalties (passive income)',
    'Staking (8-40% APY)',
  ];
  
  const spendWays = [
    'Skill upgrades (10-50 per upgrade)',
    'Character/skill slots (50-1,000)',
    'Tournament entry (20-100)',
    'Voice narration (5 per battle)',
    'Cosmetics (future)',
  ];
  
  const keyFacts = [
    { label: 'Total Supply', value: '1 Billion' },
    { label: 'Player Rewards', value: '45%' },
    { label: 'Blockchain', value: 'Solana' },
    { label: 'Deflationary', value: '50% Burns' },
  ];
  
  return (
    <section ref={ref} className="py-20 md:py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-cta flex items-center justify-center text-4xl font-black text-white shadow-[0_0_50px_rgba(139,92,246,0.5)]">
              $B
            </div>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-gradient">
            $BATTLE Token Economy
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Earn-First Model: Playing &gt; Buying
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Earn */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Earn $BATTLE</h3>
              </div>
              <ul className="space-y-3">
                {earnWays.map((way, index) => (
                  <li key={index} className="flex items-start gap-3 text-text-secondary">
                    <span className="text-green-400 mt-1">•</span>
                    <span>{way}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
          
          {/* Spend */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Spend $BATTLE</h3>
              </div>
              <ul className="space-y-3">
                {spendWays.map((way, index) => (
                  <li key={index} className="flex items-start gap-3 text-text-secondary">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>{way}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
        
        {/* Key Facts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="bg-gradient-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary-purple/20 flex items-center justify-center">
                <PieChart className="w-6 h-6 text-primary-purple" />
              </div>
              <h3 className="text-2xl font-bold text-white">Key Facts</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {keyFacts.map((fact, index) => (
                <div key={index} className="text-center">
                  <p className="text-text-muted text-sm mb-1">{fact.label}</p>
                  <p className="text-2xl font-bold text-white">{fact.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-8"
        >
          <a href="/tokenomics">
            <Button variant="secondary" size="lg">
              View Full Tokenomics
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

