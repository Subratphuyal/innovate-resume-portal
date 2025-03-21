
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import SkillsSection from '@/components/sections/Skills';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SkillsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-tech-darkBlue text-tech-blue">
      <Navbar />
      <div className="pt-24">
        <SkillsSection />
        
        <div className="flex justify-center gap-4 mb-16">
          <Button 
            asChild
            className="bg-tech-blue hover:bg-tech-blue/80 text-tech-darkBlue rounded-full px-8 font-bold"
          >
            <Link to="/gallery">
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button 
            asChild
            variant="outline" 
            className="glass border-tech-blue/40 hover:bg-tech-blue/10 text-tech-blue rounded-full px-8"
          >
            <Link to="/contact">
              Contact Me
            </Link>
          </Button>
        </div>
        
        <footer className="py-6 text-center text-tech-blue/60 text-sm">
          <div className="container mx-auto">
            <p>© {new Date().getFullYear()} Subrat Phuyal. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default SkillsPage;
