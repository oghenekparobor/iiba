'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Palette, 
  Swords, 
  Link2, 
  Coins, 
  Trophy, 
  Mic, 
  Users as UsersIcon, 
  Users2, 
  Vote 
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const features = [
    {
      icon: Palette,
      title: 'Limitless Creativity',
      description: 'Design any character or skill you can imagine. No templates.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Swords,
      title: 'AI-Powered Battles',
      description: 'Rich text narratives bring your imagination to life.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Link2,
      title: 'True Ownership (NFTs)',
      description: 'Characters, skills, and achievements are blockchain assets.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Coins,
      title: 'Earn $BATTLE Token',
      description: 'Play, win, and create to earn. F2P competitive.',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Trophy,
      title: 'Competitive Ranked System',
      description: 'ELO-based matchmaking. Prove your strategy and creativity.',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: Mic,
      title: 'Voice Narration',
      description: 'Optional AI voice reads your battles like an audiobook.',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: UsersIcon,
      title: 'Battle Royale Tournaments',
      description: '8-64 player brackets with $BATTLE prize pools.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Users2,
      title: 'Creator Economy',
      description: 'Design characters/skills for others. Earn royalties.',
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Vote,
      title: 'DAO Governance',
      description: '$BATTLE holders vote on game evolution.',
      gradient: 'from-violet-500 to-purple-500',
    },
  ];
  
  return (
    <section ref={ref} className="py-20 md:py-32 bg-bg-darker relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-gradient">
            Key Features
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Everything you need to build your legend
          </p>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card hover className="h-full">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

