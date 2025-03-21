
import React, { useEffect, useRef } from 'react';
import { ChevronDown, Cloud, Database, Github, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedText from '@/components/ui/AnimatedText';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);

    // Define particles
    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
    }[] = [];

    // Create particles
    const createParticles = () => {
      const particleCount = Math.floor(window.innerWidth / 20);
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          alpha: Math.random() * 0.5 + 0.1,
        });
      }
    };

    createParticles();

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${p.alpha})`;
        ctx.fill();
        
        // Move particles
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
      }
      
      // Connect nearby particles with lines
      connectParticles();
      
      requestAnimationFrame(animate);
    };

    // Connect particles that are close to each other
    const connectParticles = () => {
      const maxDistance = 150;
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < maxDistance) {
            const opacity = 1 - (distance / maxDistance);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(14, 165, 233, ${opacity * 0.2})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasDimensions);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      
      {/* Floating Icon Elements */}
      <div className="absolute z-10">
        <div className="absolute -left-4 -top-24 animate-float animation-delay-300">
          <GlassmorphicCard className="p-3">
            <Cloud className="text-tech-blue h-8 w-8" />
          </GlassmorphicCard>
        </div>
        <div className="absolute left-44 -top-6 animate-float animation-delay-100">
          <GlassmorphicCard className="p-3">
            <Database className="text-tech-blue h-8 w-8" />
          </GlassmorphicCard>
        </div>
        <div className="absolute -right-16 -top-16 animate-float animation-delay-200">
          <GlassmorphicCard className="p-3">
            <Server className="text-tech-blue h-8 w-8" />
          </GlassmorphicCard>
        </div>
        <div className="absolute right-36 top-20 animate-float animation-delay-400">
          <GlassmorphicCard className="p-3">
            <Github className="text-tech-blue h-8 w-8" />
          </GlassmorphicCard>
        </div>
      </div>

      <div className="container px-6 z-10 text-center md:text-left mt-16">
        <div className="md:max-w-3xl mx-auto md:mx-0">
          <span className="inline-block font-mono text-sm md:text-base px-4 py-2 rounded-full glass mb-4 animate-fade-in">
            <span className="text-tech-blue">$</span> DevOps Engineer / Cloud Architect
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <AnimatedText 
              text="Subrat Phuyal" 
              className="text-gradient block mb-2"
              delay={100}
            />
            <AnimatedText 
              text="DevSecOps Expert" 
              className="text-white/80 block"
              delay={300}
            />
          </h1>
          
          <p className="text-base md:text-lg text-white/60 mb-8 max-w-2xl animate-fade-in animation-delay-500">
            Building and securing scalable cloud infrastructure with automation, implementing CI/CD pipelines, 
            and ensuring system reliability and security.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <Button 
              size="lg"
              className="bg-tech-blue hover:bg-tech-blue/80 text-white rounded-full px-8 py-6 animate-fade-in animation-delay-100 w-full sm:w-auto"
            >
              Download CV
            </Button>
            <a 
              href="#contact" 
              className="flex items-center gap-2 px-8 py-6 rounded-full glass hover:bg-white/5 transition-all animate-fade-in animation-delay-200 w-full sm:w-auto justify-center"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <a href="#about" className="text-tech-blue">
          <ChevronDown size={30} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
