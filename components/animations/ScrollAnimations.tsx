'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollAnimations() {
  useEffect(() => {
    // Parallax effect for background elements
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    parallaxElements.forEach((element) => {
      gsap.to(element, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          scrub: true,
        },
      });
    });
    
    // Fade in animations for sections
    const sections = document.querySelectorAll('section[data-animate]');
    sections.forEach((section) => {
      gsap.from(section.children, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
        },
      });
    });
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  return null;
}

