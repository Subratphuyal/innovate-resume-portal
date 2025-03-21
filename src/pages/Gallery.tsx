
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import AnimatedText from '@/components/ui/AnimatedText';

const Gallery: React.FC = () => {
  // Sample gallery content - in a real site, this would be dynamic
  const galleryItems = [
    {
      id: 1,
      title: 'AWS Architecture',
      description: 'Cloud infrastructure design for scalable applications',
      imageSrc: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3',
      category: 'Cloud',
    },
    {
      id: 2,
      title: 'CI/CD Pipeline',
      description: 'Automated deployment workflow',
      imageSrc: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31',
      category: 'DevOps',
    },
    {
      id: 3,
      title: 'Kubernetes Cluster',
      description: 'Container orchestration setup',
      imageSrc: 'https://images.unsplash.com/photo-1617854818583-09e7f077a156',
      category: 'Containers',
    },
    {
      id: 4,
      title: 'Security Implementation',
      description: 'HIPAA compliance security protocols',
      imageSrc: 'https://images.unsplash.com/photo-1563986768609-322da13575f3',
      category: 'Security',
    },
    {
      id: 5,
      title: 'Monitoring Dashboard',
      description: 'Real-time system monitoring',
      imageSrc: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      category: 'Monitoring',
    },
    {
      id: 6,
      title: 'Database Architecture',
      description: 'Optimized database schema design',
      imageSrc: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d',
      category: 'Database',
    },
  ];

  const categories = Array.from(new Set(galleryItems.map(item => item.category)));

  return (
    <div className="min-h-screen bg-tech-darkBlue text-white pt-24 pb-16">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <AnimatedText 
            text="Project Gallery" 
            className="text-3xl md:text-5xl font-bold mb-6"
          />
          <p className="text-white/60 max-w-2xl mx-auto">
            A visual showcase of my DevOps and cloud architecture projects
          </p>
        </div>

        {/* Featured carousel */}
        <div className="mb-16">
          <h2 className="text-xl font-bold mb-6 text-tech-blue">Featured Projects</h2>
          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent>
              {galleryItems.slice(0, 3).map((item) => (
                <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2 h-full">
                    <GlassmorphicCard className="h-full flex flex-col" hoverEffect={true}>
                      <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                        <img 
                          src={item.imageSrc} 
                          alt={item.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-white/60 mb-4">{item.description}</p>
                      <span className="text-xs font-mono text-tech-blue mt-auto">
                        {item.category}
                      </span>
                    </GlassmorphicCard>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {/* Gallery grid */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-tech-blue">All Projects</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
              <button className="text-xs px-4 py-1.5 rounded-full bg-tech-blue text-white">
                All
              </button>
              {categories.map((category) => (
                <button 
                  key={category} 
                  className="text-xs px-4 py-1.5 rounded-full glass hover:bg-white/10"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <GlassmorphicCard 
                key={item.id} 
                className="overflow-hidden"
                hoverEffect={true}
              >
                <div className="relative h-48 -mx-6 -mt-6 mb-4">
                  <img 
                    src={item.imageSrc} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-tech-darkBlue to-transparent"></div>
                  <span className="absolute bottom-2 right-2 text-xs font-mono px-2 py-1 rounded-full glass">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.description}</p>
              </GlassmorphicCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
