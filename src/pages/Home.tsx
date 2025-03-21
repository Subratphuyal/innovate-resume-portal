
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Slideshow from '@/components/ui/Slideshow';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  // Sample tech-related images for slideshow
  const images = [
    {
      src: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      alt: "Technology - Laptop with code"
    },
    {
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      alt: "Circuit board closeup"
    },
    {
      src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      alt: "Programming screen"
    },
    {
      src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
      alt: "Person using laptop"
    },
    {
      src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
      alt: "Developer working"
    }
  ];

  return (
    <div className="min-h-screen bg-tech-darkBlue text-white">
      <Navbar />
      
      <div className="relative h-screen">
        {/* Full-screen slideshow */}
        <div className="absolute inset-0 z-0">
          <Slideshow images={images} autoplaySpeed={6000} />
        </div>
        
        {/* Content overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="glass p-8 rounded-2xl max-w-3xl mx-auto backdrop-blur-md">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient">
              DevOps & Cloud Solutions
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8">
              Automation • Security • Scalability
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                asChild
                size="lg" 
                className="bg-tech-blue hover:bg-tech-blue/80 text-white rounded-full px-8"
              >
                <Link to="/portfolio">
                  View Portfolio <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                asChild
                variant="outline" 
                size="lg" 
                className="glass border-white/20 hover:bg-white/10 text-white rounded-full px-8"
              >
                <Link to="/contact">
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
