'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { X, Check, Sparkles, Shield, Zap, Infinity, Coins } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function ProblemSolution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const problems = [
    { icon: X, text: 'Fixed Mechanics - Pre-defined skills and classes' },
    { icon: X, text: 'No True Ownership - Companies own your characters' },
    { icon: X, text: 'Pay-to-Win - Money > Skill' },
    { icon: X, text: 'Static Content - Limited replayability' },
    { icon: X, text: 'Walled Gardens - No asset interoperability' },
  ];
  
  const solutions = [
    { icon: Sparkles, text: 'Infinite Creativity - Design any character/skill you imagine' },
    { icon: Shield, text: 'True Ownership - NFTs on Solana blockchain' },
    { icon: Zap, text: 'Skill-Based - Creativity and strategy win, not wallet size' },
    { icon: Infinity, text: 'Limitless Content - AI generates unique battles' },
    { icon: Coins, text: 'Web3 Economy - Trade, earn, and own your creations' },
  ];
  
  return (
    <section ref={ref} className="py-20 md:py-32 bg-bg-darker relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-gradient">
            Gaming Needs a Revolution
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 relative">
          {/* Divider line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-purple via-accent-pink to-primary-blue origin-top"
          />
          
          {/* The Problem */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-4"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-red-400">The Problem</h3>
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
              >
                <Card hover className="flex items-start gap-4 bg-red-500/5 border-red-500/20">
                  <problem.icon className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                  <p className="text-text-secondary">{problem.text}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          {/* The Solution */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-4"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-green-400">The Solution</h3>
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
              >
                <Card hover className="flex items-start gap-4 bg-green-500/5 border-green-500/20">
                  <solution.icon className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <p className="text-text-secondary">{solution.text}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

