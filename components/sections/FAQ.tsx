'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Accordion } from '@/components/ui/Accordion';
import { Input } from '@/components/ui/Input';

export function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [searchQuery, setSearchQuery] = useState('');
  
  const faqs = [
    {
      question: 'Is IIBA free to play?',
      answer: 'Yes! Create characters and battle for free. Earn $BATTLE through gameplay. Optional purchases for convenience.',
    },
    {
      question: 'What blockchain does IIBA use?',
      answer: 'Solana - fast, cheap (~$0.01 fees), and eco-friendly.',
    },
    {
      question: 'Do I need crypto experience?',
      answer: 'No! We support social login with custodial wallets for beginners. Advanced users can connect their own wallets.',
    },
    {
      question: 'How are battles decided?',
      answer: 'AI analyzes character attributes, skills, and tactics. Uses verifiable randomness for fairness. Skill-based outcomes.',
    },
    {
      question: 'Can I trade my characters?',
      answer: 'Yes! Characters and skills are NFTs. Trade on our marketplace or external platforms.',
    },
    {
      question: 'When does IIBA launch?',
      answer: 'Beta launches Q1 2026. Join waitlist for early access.',
    },
    {
      question: 'How do I earn $BATTLE?',
      answer: 'Win battles, complete quests, compete in tournaments, create popular content, stake tokens, and more.',
    },
    {
      question: 'Is this pay-to-win?',
      answer: 'No! Earning through play is more rewarding than buying. Purchase limits prevent whales. Skill > Money.',
    },
  ];
  
  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <section ref={ref} className="py-20 md:py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-gradient">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-text-secondary mb-8">
            Everything you need to know about IIBA
          </p>
          
          {/* Search bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
            <Input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-bg-card border border-primary-purple/20 rounded-2xl p-6 md:p-8"
        >
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <Accordion
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))
          ) : (
            <p className="text-center text-text-muted py-8">
              No questions match your search.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

