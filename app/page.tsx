import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { ProblemSolution } from '@/components/sections/ProblemSolution';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Features } from '@/components/sections/Features';
import { Tokenomics } from '@/components/sections/Tokenomics';
import { Roadmap } from '@/components/sections/Roadmap';
import { FAQ } from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/CTASection';
import { ScrollAnimations } from '@/components/animations/ScrollAnimations';

export default function Home() {
  return (
    <>
      <ScrollAnimations />
      <Navbar />
      
      <main id="main-content">
        <Hero />
        
        <ProblemSolution />
        
        <section id="how-it-works">
          <HowItWorks />
        </section>
        
        <section id="features">
          <Features />
        </section>
        
        <section id="tokenomics">
          <Tokenomics />
        </section>
        
        <section id="roadmap">
          <Roadmap />
        </section>
        
        <section id="faq">
          <FAQ />
        </section>
        
        <CTASection />
      </main>
      
      <Footer />
    </>
  );
}

