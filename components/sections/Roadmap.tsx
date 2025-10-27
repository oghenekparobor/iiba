'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Circle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { fadeInUp } from '@/lib/animations';

export function Roadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const phases = [
    {
      phase: 'PHASE 1: FOUNDATION',
      period: 'Q1 2026',
      status: 'in-progress',
      items: [
        { text: 'Smart contracts deployed', completed: true },
        { text: '$BATTLE token launch', completed: true },
        { text: 'Character & skill creation', completed: true },
        { text: 'Basic battle system', completed: true },
        { text: 'Beta testing', completed: false, current: true },
      ],
    },
    {
      phase: 'PHASE 2: ENHANCEMENT',
      period: 'Q2 2026',
      status: 'upcoming',
      items: [
        { text: 'Interactive battle mode', completed: false },
        { text: 'Skill upgrade system', completed: false },
        { text: 'Battle royale tournaments', completed: false },
        { text: 'Voice narration', completed: false },
        { text: 'Marketplace beta', completed: false },
      ],
    },
    {
      phase: 'PHASE 3: DECENTRALIZATION',
      period: 'Q3 2026',
      status: 'upcoming',
      items: [
        { text: 'Full marketplace launch', completed: false },
        { text: 'DAO governance', completed: false },
        { text: 'Guild system', completed: false },
        { text: 'Mobile app', completed: false },
        { text: 'Creator tools', completed: false },
      ],
    },
    {
      phase: 'PHASE 4: VISUALIZATION',
      period: 'Q4 2026+',
      status: 'future',
      items: [
        { text: 'AI-generated character art', completed: false },
        { text: 'Battle animations', completed: false },
        { text: '3D models', completed: false },
        { text: 'VR prototype', completed: false },
        { text: 'Metaverse expansion', completed: false },
      ],
    },
  ];
  
  return (
    <section ref={ref} className="py-20 md:py-32 bg-bg-darker relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-gradient">
            The Journey Ahead
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Building the future of imagination-driven gaming
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {phases.map((phase, phaseIndex) => (
            <motion.div
              key={phaseIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: phaseIndex * 0.1 }}
            >
              <Card 
                hover 
                className={`h-full ${
                  phase.status === 'in-progress' 
                    ? 'border-primary-purple shadow-[0_0_30px_rgba(139,92,246,0.3)]' 
                    : ''
                }`}
              >
                <div className="mb-4">
                  {phase.status === 'in-progress' && (
                    <span className="inline-block px-3 py-1 text-xs font-bold bg-primary-purple/20 text-primary-purple rounded-full mb-2">
                      IN PROGRESS
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white mb-1">
                    {phase.phase}
                  </h3>
                  <p className="text-sm text-text-muted">{phase.period}</p>
                </div>
                
                <ul className="space-y-3">
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      {item.completed ? (
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Circle 
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            item.current ? 'text-primary-purple animate-pulse' : 'text-text-muted'
                          }`} 
                        />
                      )}
                      <span className={`text-sm ${
                        item.completed ? 'text-text-secondary' : 'text-text-secondary'
                      }`}>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

