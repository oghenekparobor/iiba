'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Wand2, Swords, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { fadeInUp } from '@/lib/animations';

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const steps = [
    {
      number: 1,
      icon: User,
      title: 'Create Your Character',
      description: 'Write your hero\'s name, backstory, and attributes. Allocate 100 points across Strength, Agility, Intellect, Defense, Stamina, and Luck. Mint as NFT for FREE.',
      side: 'left',
    },
    {
      number: 2,
      icon: Wand2,
      title: 'Design Unique Skills',
      description: 'Describe your powers in natural language. Want a "Void Blade that ignores armor"? Write it. AI analyzes for balance. Create up to 5 skills per character.',
      side: 'right',
    },
    {
      number: 3,
      icon: Swords,
      title: 'Battle & Earn',
      description: 'Enter ranked battles or tournaments. AI generates epic text narratives of your combat. Win to earn $BATTLE tokens and climb the ELO leaderboard.',
      side: 'left',
    },
    {
      number: 4,
      icon: TrendingUp,
      title: 'Upgrade & Trade',
      description: 'Level up characters and upgrade skills (manual or AI). Trade characters on marketplace. Earn from your creations. Build legendary roster.',
      side: 'right',
    },
  ];
  
  return (
    <section ref={ref} className="py-20 md:py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-gradient">
            How It Works
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Four simple steps to unleash your imagination
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-purple via-accent-pink to-primary-blue transform -translate-x-1/2" />
          
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: step.side === 'left' ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  step.side === 'right' ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1 w-full">
                  <Card hover className="relative">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-cta flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-white">
                          {step.title}
                        </h3>
                        <p className="text-text-secondary leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
                
                {/* Number badge */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-cta flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                    <span className="text-2xl font-black text-white">{step.number}</span>
                  </div>
                </div>
                
                {/* Spacer for alignment */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

