
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

const Portfolio: React.FC = () => {
  return (
    <div className="min-h-screen bg-tech-darkBlue text-tech-blue">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Contact />
      
      <footer className="py-6 text-center text-tech-blue/60 text-sm">
        <div className="container mx-auto">
          <p>© {new Date().getFullYear()} Subrat Phuyal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
