
import React, { useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

const Index: React.FC = () => {
  useEffect(() => {
    // Initialize scroll animations
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      threshold: 0.1,
    });

    document.querySelectorAll('.appears').forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-tech-darkBlue text-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Contact />
      
      <footer className="py-6 text-center text-white/60 text-sm">
        <div className="container mx-auto">
          <p>© {new Date().getFullYear()} Subrat Phuyal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
