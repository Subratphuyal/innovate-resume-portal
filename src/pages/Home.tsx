
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Slideshow from '@/components/ui/Slideshow';
import { Button } from '@/components/ui/button';
import { ArrowRight, Camera, Map, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedText from '@/components/ui/AnimatedText';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import ScrollReveal from '@/components/ui/ScrollReveal';

const Home: React.FC = () => {
  // Sample images for slideshow - replace with your photography
  const images = [
    {
      src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
      alt: "Nepal mountains and landscapes"
    },
    {
      src: "https://images.unsplash.com/photo-1544735716-ea9ef4d662d7",
      alt: "Trekking in the Himalayas"
    },
    {
      src: "https://images.unsplash.com/photo-1553374402-559e8b431161",
      alt: "Nepal cultural photography"
    },
    {
      src: "https://images.unsplash.com/photo-1456694639403-5dec7a6c6e9b",
      alt: "Mountain expedition"
    },
    {
      src: "https://images.unsplash.com/photo-1531755930914-8c52d3543883",
      alt: "Landscape photography"
    }
  ];

  // Featured portfolio items
  const featuredItems = [
    {
      title: "Photography",
      description: "Visual stories from my travels around Nepal and beyond",
      icon: <Camera className="h-10 w-10 text-tech-gold" />,
      link: "/gallery"
    },
    {
      title: "Trek Maps",
      description: "Explore the routes and trails I've experienced",
      icon: <Map className="h-10 w-10 text-tech-gold" />,
      link: "/explore"
    },
    {
      title: "Videos",
      description: "Moving glimpses of extraordinary places",
      icon: <Video className="h-10 w-10 text-tech-gold" />,
      link: "/gallery"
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
              Subrat Phuyal
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8">
              Photography • Travel • Adventure
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                asChild
                size="lg" 
                className="bg-tech-gold hover:bg-tech-gold/80 text-black rounded-full px-8"
              >
                <Link to="/gallery">
                  View Gallery <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                asChild
                variant="outline" 
                size="lg" 
                className="glass border-tech-gold/20 hover:bg-white/10 text-white rounded-full px-8"
              >
                <Link to="/explore">
                  Explore Maps
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Work Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <AnimatedText 
              text="Featured Work" 
              className="text-3xl md:text-5xl font-bold mb-6 text-gradient"
            />
            <p className="text-white/60 max-w-2xl mx-auto">
              A glimpse into my world through images, videos, and experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Link to={item.link}>
                  <GlassmorphicCard className="h-full transition-all duration-300 hover:translate-y-[-5px] hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.3)]">
                    <div className="flex flex-col items-center text-center p-6">
                      <div className="mb-6">{item.icon}</div>
                      <h3 className="text-xl font-bold mb-4 text-tech-gold">{item.title}</h3>
                      <p className="text-white/70 mb-6">{item.description}</p>
                      <span className="text-tech-gold/70 text-sm font-mono">Explore →</span>
                    </div>
                  </GlassmorphicCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Photography Preview */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <AnimatedText 
              text="Recent Photography" 
              className="text-2xl md:text-4xl font-bold text-gradient mb-6 md:mb-0"
            />
            <Button 
              asChild
              variant="outline" 
              className="border-tech-gold/30 hover:bg-tech-gold/10 text-tech-gold"
            >
              <Link to="/gallery">View Full Gallery</Link>
            </Button>
          </div>
          
          <div className="photo-grid">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="photo-card aspect-square rounded-lg overflow-hidden">
                <img 
                  src={`https://source.unsplash.com/random/600x600?nepal,mountains&sig=${item}`} 
                  alt="Photography sample" 
                  className="h-full w-full object-cover"
                />
                <div className="fade-overlay">
                  <h4 className="text-white font-medium text-lg">Nepal Highlands</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-tech-gold/10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-tech-gold/60 text-sm">
            © {new Date().getFullYear()} Subrat Phuyal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
