'use client';

import { useState } from 'react';
import { Twitter, MessageCircle, Send, Youtube, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setEmail('');
      }
    } catch (error) {
      console.error('Failed to subscribe:', error);
    }
  };
  
  const productLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Tokenomics', href: '#tokenomics' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'Whitepaper', href: '#' },
    { label: 'Docs', href: '#' },
  ];
  
  const communityLinks = [
    { label: 'Discord', href: '#', icon: MessageCircle },
    { label: 'Twitter', href: '#', icon: Twitter },
    { label: 'Telegram', href: '#', icon: Send },
    { label: 'YouTube', href: '#', icon: Youtube },
    { label: 'Medium', href: '#', icon: FileText },
  ];
  
  const companyLinks = [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ];
  
  return (
    <footer className="bg-bg-darker border-t border-primary-purple/20 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Column 1 - IIBA */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-cta flex items-center justify-center">
                <span className="text-xl font-black text-white">⚔️</span>
              </div>
              <span className="text-xl font-black text-white">IIBA</span>
            </div>
            <p className="text-text-secondary mb-4 text-sm">
              Where imagination becomes reality
            </p>
            <p className="text-text-muted text-xs">
              © 2025 IIBA. All rights reserved.
            </p>
          </div>
          
          {/* Column 2 - Product */}
          <div>
            <h3 className="text-white font-bold mb-4">Product</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-primary-purple transition-colors text-sm inline-block hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3 - Community */}
          <div>
            <h3 className="text-white font-bold mb-4">Community</h3>
            <ul className="space-y-2">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-primary-purple transition-colors text-sm flex items-center gap-2 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4 - Newsletter */}
          <div>
            <h3 className="text-white font-bold mb-4">Stay Updated</h3>
            {isSubmitted ? (
              <div className="text-green-400 text-sm">
                ✅ Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="text-sm"
                />
                <Button type="submit" variant="primary" size="sm" className="w-full">
                  Subscribe
                </Button>
                <p className="text-text-muted text-xs">
                  Get battle updates, $BATTLE news, and exclusive drops.
                </p>
              </form>
            )}
          </div>
        </div>
        
        {/* Bottom section */}
        <div className="pt-8 border-t border-text-muted/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-text-muted">
              {companyLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-bg-card border border-primary-purple/20 flex items-center justify-center hover:bg-primary-purple/20 hover:border-primary-purple transition-all"
                aria-label="Discord"
              >
                <MessageCircle className="w-5 h-5 text-text-secondary hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-bg-card border border-primary-purple/20 flex items-center justify-center hover:bg-primary-purple/20 hover:border-primary-purple transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-text-secondary hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-bg-card border border-primary-purple/20 flex items-center justify-center hover:bg-primary-purple/20 hover:border-primary-purple transition-all"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5 text-text-secondary hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

